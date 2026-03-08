import List "mo:core/List";
import Map "mo:core/Map";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type ClubInfo = {
    tagline : Text;
    about : Text;
    address : Text;
    phone : Text;
    email : Text;
  };

  type Event = {
    id : Nat;
    title : Text;
    date : Time.Time;
    description : Text;
    imageUrl : ?Text;
  };

  module Event {
    public func compareByDate(event1 : Event, event2 : Event) : Order.Order {
      Int.compare(event1.date, event2.date);
    };
  };

  let admins = Map.empty<Principal, Bool>();
  var clubInfo : ?ClubInfo = null;
  let events = Map.empty<Nat, Event>();
  var nextEventId = 0;
  let gallery = List.empty<Text>();

  system func preupgrade() {
    if (admins.isEmpty()) {
      Runtime.trap("At least one admin must be set before canister installation.");
    };
  };

  public shared ({ caller }) func addAdmin(admin : Principal) : async () {
    assertIsAdmin(caller);
    if (admins.containsKey(admin)) {
      Runtime.trap("Admin already exists");
    };
    admins.add(admin, true);
  };

  func assertIsAdmin(caller : Principal) : () {
    switch (admins.get(caller)) {
      case (null) { Runtime.trap("Unauthorized") };
      case (?isAdmin) {
        if (not isAdmin) { Runtime.trap("Unauthorized") };
      };
    };
  };

  public query ({ caller }) func isAdmin(callerToCheck : Principal) : async Bool {
    switch (admins.get(callerToCheck)) {
      case (?true) { true };
      case (_) { false };
    };
  };

  public shared ({ caller }) func setClubInfo(newInfo : ClubInfo) : async () {
    assertIsAdmin(caller);
    clubInfo := ?newInfo;
  };

  public query ({ caller }) func getClubInfo() : async ClubInfo {
    switch (clubInfo) {
      case (null) { Runtime.trap("Club info not set") };
      case (?info) { info };
    };
  };

  public shared ({ caller }) func addEvent(title : Text, date : Time.Time, description : Text, imageUrl : ?Text) : async () {
    assertIsAdmin(caller);
    let event : Event = {
      id = nextEventId;
      title;
      date;
      description;
      imageUrl;
    };
    events.add(nextEventId, event);
    nextEventId += 1;
  };

  public query ({ caller }) func getAllEvents() : async [Event] {
    events.values().toArray().sort(Event.compareByDate);
  };

  public shared ({ caller }) func addGalleryImage(imageUrl : Text) : async () {
    assertIsAdmin(caller);
    gallery.add(imageUrl);
  };

  public query ({ caller }) func getGallery() : async [Text] {
    gallery.toArray();
  };
};
