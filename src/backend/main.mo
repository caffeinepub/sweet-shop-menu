import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Migration "migration";

(with migration = Migration.run)
actor {
  module Address {
    public type Address = {
      postcode : Text;
      city : Text;
      street : Text;
      streetNumber : Text;
    };
  };

  module Product {
    public type Product = {
      amount : Nat;
      id : Nat;
    };
  };

  module CartItem {
    public type CartItem = {
      productId : Nat;
      productName : Text;
      quantity : Nat;
      price : Nat;
    };
  };

  module CustomBox {
    public type SweetsSelection = {
      sweetId : Nat;
      quantity : Nat;
    };

    public type CustomBox = {
      userId : Nat;
      selections : [SweetsSelection];
      personalizedMessage : Text;
      giftWrapping : Bool;
      totalPrice : Nat;
      id : Nat;
    };
  };

  module Order {
    public type Order = {
      userId : Nat;
      note : Text;
      id : Nat;
      totalPrice : Nat;
      userAddress : Address.Address;
      items : [CartItem.CartItem];
      customBox : ?CustomBox.CustomBox;
      paymentMethod : Text; // "bank" | "gpay" | "upi"
      paymentStatus : Text; // "pending" | "completed" | "failed"
    };
  };

  module Review {
    public type Review = {
      orderId : Nat;
      rating : Nat;
      comment : Text;
      id : Nat;
      userId : Nat;
    };
  };

  let orders = Map.empty<Nat, Order.Order>();
  let reviews = Map.empty<Nat, Review.Review>();
  let customBoxes = Map.empty<Nat, CustomBox.CustomBox>();

  public shared ({ caller }) func addOrder(order : Order.Order) : async () {
    orders.add(order.id, order);
  };

  public shared ({ caller }) func addCustomBox(customBox : CustomBox.CustomBox) : async () {
    customBoxes.add(customBox.id, customBox);
  };

  public shared ({ caller }) func addReview(review : Review.Review) : async () {
    reviews.add(review.id, review);
  };

  public query ({ caller }) func getAllOrders() : async [Order.Order] {
    orders.values().toArray();
  };

  public query ({ caller }) func getAllReviews() : async [Review.Review] {
    reviews.values().toArray();
  };

  public query ({ caller }) func getAllCustomBoxes() : async [CustomBox.CustomBox] {
    customBoxes.values().toArray();
  };
};
