import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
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

  module OldOrder {
    public type Order = {
      userId : Nat;
      note : Text;
      id : Nat;
      totalPrice : Nat;
      userAddress : Address.Address;
      items : [CartItem.CartItem];
      customBox : ?CustomBox.CustomBox;
    };
  };

  module NewOrder {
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

  type OldActor = {
    orders : Map.Map<Nat, OldOrder.Order>;
    reviews : Map.Map<Nat, Review.Review>;
    customBoxes : Map.Map<Nat, CustomBox.CustomBox>;
  };

  type NewActor = {
    orders : Map.Map<Nat, NewOrder.Order>;
    reviews : Map.Map<Nat, Review.Review>;
    customBoxes : Map.Map<Nat, CustomBox.CustomBox>;
  };

  func convertOrder(oldOrder : OldOrder.Order) : NewOrder.Order {
    {
      oldOrder with
      paymentMethod = "bank";
      paymentStatus = "pending";
    };
  };

  public func run(old : OldActor) : NewActor {
    let newOrders = old.orders.map<Nat, OldOrder.Order, NewOrder.Order>(
      func(_id, order) { convertOrder(order) }
    );
    {
      old with
      orders = newOrders;
    };
  };
};
