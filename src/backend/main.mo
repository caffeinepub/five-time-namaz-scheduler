import Time "mo:core/Time";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";

import List "mo:core/List";


actor {
  type MosqueId = Nat;
  type Announcement = {
    message : Text;
    timestamp : Time.Time;
  };

  type Coordinates = {
    latitude : Float;
    longitude : Float;
  };

  type ImmutableMosque = {
    id : MosqueId;
    name : Text;
    city : Text;
    address : Text;
    coordinates : Coordinates;
    prayerTimes : [(Text, Time.Time)];
    announcements : [Announcement];
    imamPrincipal : ?Principal;
    isApproved : Bool;
  };

  type Mosque = {
    id : MosqueId;
    name : Text;
    city : Text;
    address : Text;
    coordinates : Coordinates;
    prayerTimes : Map.Map<Text, Time.Time>;
    announcements : List.List<Announcement>;
    imamPrincipal : ?Principal;
    isApproved : Bool;
  };

  type PrayerTime = {
    name : Text;
    time : Time.Time;
  };

  module PrayerTime {
    public func compare(a : PrayerTime, b : PrayerTime) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  var superAdmin : ?Principal = null;
  var nextMosqueId = 1;

  let mosques = Map.empty<MosqueId, Mosque>();

  public shared ({ caller }) func initializeSuperAdmin() : async () {
    switch (superAdmin) {
      case (null) {
        superAdmin := ?caller;
      };
      case (?_principal) {
        Runtime.trap("Super admin already initialized. Only one super admin allowed.");
      };
    };
  };

  func ensureSuperAdmin(caller : Principal.Principal) : () {
    switch (superAdmin) {
      case (?admin) {
        if (not Principal.equal(caller, admin)) {
          Runtime.trap("Operation restricted to super admin only.");
        };
      };
      case (null) {
        Runtime.trap("Super admin not initialized. Please initialize first.");
      };
    };
  };

  func ensureImam(caller : Principal.Principal, mosqueId : MosqueId) : () {
    switch (mosques.get(mosqueId)) {
      case (null) { Runtime.trap("Mosque not found") };
      case (?mosque) {
        switch (mosque.imamPrincipal) {
          case (null) { Runtime.trap("Mosque has no imam assigned") };
          case (?imam) {
            if (not Principal.equal(caller, imam)) {
              Runtime.trap("Operation restricted to authorized imam only");
            };
          };
        };
      };
    };
  };

  public shared ({ caller }) func addMosque(
    name : Text,
    city : Text,
    address : Text,
    latitude : Float,
    longitude : Float
  ) : async MosqueId {
    let mosqueId = nextMosqueId;
    let newMosque : Mosque = {
      id = mosqueId;
      name;
      city;
      address;
      coordinates = { latitude; longitude };
      prayerTimes = Map.empty<Text, Time.Time>();
      announcements = List.empty<Announcement>();
      imamPrincipal = null;
      isApproved = false;
    };
    mosques.add(mosqueId, newMosque);
    nextMosqueId += 1;
    mosqueId;
  };

  public shared ({ caller }) func approveMosque(mosqueId : MosqueId) : async () {
    ensureSuperAdmin(caller);
    switch (mosques.get(mosqueId)) {
      case (null) { Runtime.trap("Mosque not found") };
      case (?mosque) {
        if (mosque.isApproved) {
          Runtime.trap("Mosque already approved");
        };
        let updatedMosque = { mosque with isApproved = true };
        mosques.add(mosqueId, updatedMosque);
      };
    };
  };

  public shared ({ caller }) func assignImam(mosqueId : MosqueId, imam : Principal) : async () {
    ensureSuperAdmin(caller);
    switch (mosques.get(mosqueId)) {
      case (null) { Runtime.trap("Mosque not found") };
      case (?mosque) {
        let updatedMosque = { mosque with imamPrincipal = ?imam };
        mosques.add(mosqueId, updatedMosque);
      };
    };
  };

  public shared ({ caller }) func setPrayerTime(mosqueId : MosqueId, name : Text, time : Time.Time) : async () {
    ensureImam(caller, mosqueId);
    switch (mosques.get(mosqueId)) {
      case (null) { Runtime.trap("Mosque not found") };
      case (?mosque) {
        if (not mosque.isApproved) {
          Runtime.trap("Mosque is not approved yet.");
        };
        mosque.prayerTimes.add(name, time);
      };
    };
  };

  public query ({ caller }) func getPrayerTime(mosqueId : MosqueId, name : Text) : async ?Time.Time {
    switch (mosques.get(mosqueId)) {
      case (null) { Runtime.trap("Mosque not found") };
      case (?mosque) { mosque.prayerTimes.get(name) };
    };
  };

  public query ({ caller }) func getAllPrayerTimes(mosqueId : MosqueId) : async [PrayerTime] {
    switch (mosques.get(mosqueId)) {
      case (null) { Runtime.trap("Mosque not found") };
      case (?mosque) {
        mosque.prayerTimes.entries().map(func((name, time)) { { name; time } }).toArray().sort();
      };
    };
  };

  public shared ({ caller }) func addAnnouncement(mosqueId : MosqueId, message : Text) : async () {
    ensureImam(caller, mosqueId);
    switch (mosques.get(mosqueId)) {
      case (null) { Runtime.trap("Mosque not found") };
      case (?mosque) {
        if (not mosque.isApproved) {
          Runtime.trap("Mosque is not approved yet.");
        };
        let newAnnouncement : Announcement = {
          message;
          timestamp = Time.now();
        };
        mosque.announcements.add(newAnnouncement);
      };
    };
  };

  public query ({ caller }) func getAnnouncements(mosqueId : MosqueId) : async [Announcement] {
    switch (mosques.get(mosqueId)) {
      case (null) { Runtime.trap("Mosque not found") };
      case (?mosque) {
        mosque.announcements.toArray();
      };
    };
  };

  public query ({ caller }) func getMosquesNearby(latitude : Float, longitude : Float) : async [ImmutableMosque] {
    let nearbyMosques = List.empty<Mosque>();
    for ((_, mosque) in mosques.entries()) {
      if (mosque.isApproved) {
        let distance = haversineDistance(
          latitude,
          longitude,
          mosque.coordinates.latitude,
          mosque.coordinates.longitude,
        );
        if (distance <= 10) {
          nearbyMosques.add(mosque);
        };
      };
    };
    let mosqueArray = nearbyMosques.toArray();
    mosqueArray.sort(
      func(a, b) {
        Float.compare(
          haversineDistance(latitude, longitude, a.coordinates.latitude, a.coordinates.longitude),
          haversineDistance(latitude, longitude, b.coordinates.latitude, b.coordinates.longitude),
        );
      }
    ).map(
      func(mosque) {
        {
          mosque with
          announcements = mosque.announcements.toArray();
          prayerTimes = mosque.prayerTimes.toArray();
        };
      }
    );
  };

  func haversineDistance(lat1 : Float, lon1 : Float, lat2 : Float, lon2 : Float) : Float {
    let toRadians = func(degrees : Float) : Float { degrees * (3.141592653589793 / 180) };

    let rlat1 = toRadians(lat1);
    let rlon1 = toRadians(lon1);
    let rlat2 = toRadians(lat2);
    let rlon2 = toRadians(lon2);

    let dlat = rlat2 - rlat1;
    let dlon = rlon2 - rlon1;

    let a = (Float.sin(dlat / 2) ** 2) + (Float.cos(rlat1) * Float.cos(rlat2) * (Float.sin(dlon / 2) ** 2));
    let c = 2 * Float.arctan2(Float.sqrt(a), Float.sqrt(1 - a));
    let earthRadius = 6371;

    earthRadius.toFloat() * c;
  };
};
