import Text "mo:core/Text";
import List "mo:core/List";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

actor {
  type Promotion = {
    #WWE;
    #AEW;
    #Both;
  };

  type Brand = {
    #Raw;
    #SmackDown;
    #NXT;
    #Dynamite;
    #Collision;
    #Rampage;
    #WWEAny;
    #AEWAny;
  };

  type WrestlerRole = {
    #Champion;
    #SuperStar;
    #TagTeam;
    #Stable;
  };

  type Wrestler = {
    name : Text;
    promotion : Promotion;
    brand : Brand;
    role : WrestlerRole;
    description : Text;
    imageUrl : Text;
  };

  module Wrestler {
    public func compare(w1 : Wrestler, w2 : Wrestler) : Order.Order {
      Text.compare(w1.name, w2.name);
    };
  };

  type Championship = {
    titleName : Text;
    promotion : Promotion;
    championName : Text;
    reignLength : Nat;
    imageUrl : Text;
  };

  module Championship {
    public func compare(c1 : Championship, c2 : Championship) : Order.Order {
      Text.compare(c1.titleName, c2.titleName);
    };
  };

  type Event = {
    name : Text;
    promotion : Promotion;
    date : Text;
    location : Text;
    description : Text;
    isPPV : Bool;
  };

  module Event {
    public func compare(e1 : Event, e2 : Event) : Order.Order {
      Text.compare(e1.name, e2.name);
    };
  };

  let wrestlersInitial = List.empty<Wrestler>();
  wrestlersInitial.addAll(
    [
      {
        name = "Roman Reigns";
        promotion = #WWE;
        brand = #SmackDown;
        role = #Champion;
        description = "The Tribal Chief, Universal Champion";
        imageUrl = "https://www.romanreigns.com/image.jpg";
      },
      {
        name = "Seth Rollins";
        promotion = #WWE;
        brand = #Raw;
        role = #Champion;
        description = "Visionary, WWE Universal Champion";
        imageUrl = "https://www.sethrollins.com/image.jpg";
      },
      {
        name = "Becky Lynch";
        promotion = #WWE;
        brand = #Raw;
        role = #Champion;
        description = "The Man, Women's Champion";
        imageUrl = "https://www.beckylynch.com/image.jpg";
      },
      {
        name = "The Usos";
        promotion = #WWE;
        brand = #SmackDown;
        role = #TagTeam;
        description = "Dominant Tag Team";
        imageUrl = "https://www.usos.com/image.jpg";
      },
      {
        name = "Charlotte Flair";
        promotion = #WWE;
        brand = #SmackDown;
        role = #SuperStar;
        description = "Queen of Wrestling";
        imageUrl = "https://www.charlotteflair.com/image.jpg";
      },
      {
        name = "Bobby Lashley";
        promotion = #WWE;
        brand = #Raw;
        role = #SuperStar;
        description = "The Almighty";
        imageUrl = "https://www.bobbylashley.com/image.jpg";
      },
      {
        name = "Kenny Omega";
        promotion = #AEW;
        brand = #Dynamite;
        role = #Champion;
        description = "The Best Bout Machine";
        imageUrl = "https://www.kennyomega.com/image.jpg";
      },
      {
        name = "Chris Jericho";
        promotion = #AEW;
        brand = #Dynamite;
        role = #SuperStar;
        description = "Le Champion";
        imageUrl = "https://www.chrisjericho.com/image.jpg";
      },
      {
        name = "Jon Moxley";
        promotion = #AEW;
        brand = #Dynamite;
        role = #Champion;
        description = "Former AEW World Champion";
        imageUrl = "https://www.jonmoxley.com/image.jpg";
      },
      {
        name = "Young Bucks";
        promotion = #AEW;
        brand = #Dynamite;
        role = #TagTeam;
        description = "Elite Tag Team";
        imageUrl = "https://www.youngbucks.com/image.jpg";
      },
      {
        name = "Britt Baker";
        promotion = #AEW;
        brand = #Rampage;
        role = #Champion;
        description = "D.M.D., Women's Champion";
        imageUrl = "https://www.brittbaker.com/image.jpg";
      },
      {
        name = "Darby Allin";
        promotion = #AEW;
        brand = #Rampage;
        role = #SuperStar;
        description = "Risk Taker";
        imageUrl = "https://www.darbyallin.com/image.jpg";
      },
    ].values()
  );

  let championshipsInitial = List.empty<Championship>();
  championshipsInitial.addAll(
    [
      {
        titleName = "WWE Universal Championship";
        promotion = #WWE;
        championName = "Roman Reigns";
        reignLength = 600;
        imageUrl = "https://www.wwechampionship.com/image.jpg";
      },
      {
        titleName = "WWE Raw Women's Championship";
        promotion = #WWE;
        championName = "Becky Lynch";
        reignLength = 120;
        imageUrl = "https://www.wwechampionship.com/rwwomen.jpg";
      },
      {
        titleName = "WWE Tag Team Championship";
        promotion = #WWE;
        championName = "The Usos";
        reignLength = 300;
        imageUrl = "https://www.wwechampionship.com/tag.jpg";
      },
      {
        titleName = "WWE Intercontinental Championship";
        promotion = #WWE;
        championName = "Gunther";
        reignLength = 200;
        imageUrl = "https://www.wwechampionship.com/intercontinental.jpg";
      },
      {
        titleName = "NXT Women's Championship";
        promotion = #WWE;
        championName = "Io Shirai";
        reignLength = 90;
        imageUrl = "https://www.nxtchampionship.com/women.jpg";
      },
      {
        titleName = "AEW World Championship";
        promotion = #AEW;
        championName = "Kenny Omega";
        reignLength = 300;
        imageUrl = "https://www.aewchampionship.com/world.jpg";
      },
      {
        titleName = "AEW Women's Championship";
        promotion = #AEW;
        championName = "Britt Baker";
        reignLength = 200;
        imageUrl = "https://www.aewchampionship.com/women.jpg";
      },
      {
        titleName = "AEW Tag Team Championship";
        promotion = #AEW;
        championName = "Young Bucks";
        reignLength = 180;
        imageUrl = "https://www.aewchampionship.com/tag.jpg";
      },
      {
        titleName = "AEW TNT Championship";
        promotion = #AEW;
        championName = "Darby Allin";
        reignLength = 60;
        imageUrl = "https://www.aewchampionship.com/tnt.jpg";
      },
      {
        titleName = "AEW TBS Championship";
        promotion = #AEW;
        championName = "Jade Cargill";
        reignLength = 100;
        imageUrl = "https://www.aewchampionship.com/tbs.jpg";
      },
    ].values()
  );

  let eventsInitial = List.empty<Event>();
  eventsInitial.addAll(
    [
      {
        name = "WrestleMania";
        promotion = #WWE;
        date = "2024-04-07";
        location = "SoFi Stadium, Los Angeles";
        description = "Grandest Stage of Them All";
        isPPV = true;
      },
      {
        name = "WWE Raw";
        promotion = #WWE;
        date = "2024-03-15";
        location = "Madison Square Garden, NY";
        description = "Weekly WWE Raw show";
        isPPV = false;
      },
      {
        name = "SmackDown Live";
        promotion = #WWE;
        date = "2024-03-20";
        location = "United Center, Chicago";
        description = "Friday Night SmackDown";
        isPPV = false;
      },
      {
        name = "Royal Rumble";
        promotion = #WWE;
        date = "2024-01-28";
        location = "Chase Field, Phoenix";
        description = "WWE Pay-Per-View";
        isPPV = true;
      },
      {
        name = "AEW Double or Nothing";
        promotion = #AEW;
        date = "2024-05-28";
        location = "T-Mobile Arena, Las Vegas";
        description = "AEW flagship PPV event";
        isPPV = true;
      },
      {
        name = "AEW Dynamite";
        promotion = #AEW;
        date = "2024-03-22";
        location = "Daily's Place, Jacksonville";
        description = "Weekly AEW show";
        isPPV = false;
      },
      {
        name = "AEW Rampage";
        promotion = #AEW;
        date = "2024-03-18";
        location = "Daily's Place, Jacksonville";
        description = "AEW Rampage TV show";
        isPPV = false;
      },
      {
        name = "AEW Full Gear";
        promotion = #AEW;
        date = "2024-11-19";
        location = "Target Center, Minneapolis";
        description = "AEW PPV event";
        isPPV = true;
      },
      {
        name = "Survivor Series";
        promotion = #Both;
        date = "2024-11-23";
        location = "TD Garden, Boston";
        description = "WWE PPV event";
        isPPV = true;
      },
      {
        name = "Money in the Bank";
        promotion = #Both;
        date = "2024-06-15";
        location = "O2 Arena, London";
        description = "WWE event";
        isPPV = true;
      },
    ].values()
  );

  let wrestlers = Map.empty<Text, Wrestler>();
  for (wrestler in wrestlersInitial.values()) {
    wrestlers.add(wrestler.name, wrestler);
  };

  let championships = Map.empty<Text, Championship>();
  for (championship in championshipsInitial.values()) {
    championships.add(championship.titleName, championship);
  };

  let events = Map.empty<Text, Event>();
  for (event in eventsInitial.values()) {
    events.add(event.name, event);
  };

  public query ({ caller }) func getAllWrestlers() : async [Wrestler] {
    wrestlers.values().toArray().sort();
  };

  public query ({ caller }) func getWrestlersByPromotion(promotion : Promotion) : async [Wrestler] {
    wrestlers.values().toArray().filter(
      func(w) { w.promotion == promotion }
    ).sort();
  };

  public query ({ caller }) func getAllChampionships() : async [Championship] {
    championships.values().toArray().sort();
  };

  public query ({ caller }) func getChampionshipsByPromotion(promotion : Promotion) : async [Championship] {
    championships.values().toArray().filter(
      func(c) { c.promotion == promotion }
    ).sort();
  };

  public query ({ caller }) func getAllEvents() : async [Event] {
    events.values().toArray().sort();
  };

  public query ({ caller }) func getEventsByPromotion(promotion : Promotion) : async [Event] {
    events.values().toArray().filter(
      func(e) { e.promotion == promotion }
    ).sort();
  };
};
