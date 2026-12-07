import { formatKip } from "../data.js"; // use formatKip(n) for prices

// CHECKPOINT 4 — show the customer what they ordered.
// `order` looks like: { customer: { fullName, phone, ... }, items: [...], total }
// Show at least: a thank-you with the name, the items, delivery choice, and the grand total.
function OrderSummary({ order, onBackToShop }) {
  console.log("DATA FROM CHECKOUT>>>", order);

const mockOrder = {
    "customer": {
        "fullName": "saleumsack",
        "phone": "77508747",
        "email": "saleumsack@loca.la",
        "province": "ນະຄອນຫຼວງວຽງຈັນ",
        "delivery": "pickup",
        "address": "",
        "payment": "transfer",
        "note": "ທົດລອງ",
        "agree": true
    },
    "items": [
        {
            "id": 2,
            "name": "ຜ້າໄໝ",
            "emoji": "🧣",
            "price": 150000,
            "category": "ເຄື່ອງນຸ່ງ",
            "inStock": true,
            "qty": 1
        },
      {
            "id": 3,
            "name": "ຜ້າໄໝ",
            "emoji": "🧣",
            "price": 150000,
            "category": "ເຄື່ອງນຸ່ງ",
            "inStock": true,
            "qty": 1
        },
    ],
    "total": 150000
}

if (!order?.customer) {
  return null;
}
const {fullName, email, province , phone, delivery,payment} = order.customer;
const {items, total} = order;


  return (
    <div className="summary" data-testid="summary">
      <div className="summary-icon">✅</div>
      <h2 className="checkout-title">ສັ່ງຊື້ສຳເລັດ · Order placed</h2>
      <p className="muted"> Thank u {fullName}! This is a summary of your order.</p>

      <ul className="cart-list">
        {items.map((item) => (      
          <li  key={item.id} className="cart-item">
          <span className="cart-item-emoji">{item.emoji}</span>
          <div className="info">
            <div className="name">{item.name} X{item.qty}</div>
            <div className="line"> {formatKip(item.price * item.qty)}</div>
          </div>
        </li>
      
      ))}
      </ul>
      
<div className="summary-list">

        <dt>ເບີໂທ:</dt>
        <dd>{phone}</dd>

        <dt>ອີເມວ:</dt>
        <dd>{email}</dd>

        <dt>ແຂວງ:</dt>
        <dd>{province}</dd>

        <dt>ການຮັບສິນຄ້າ:</dt>
        <dd> {delivery === "pickup" ? "ມາຮັບເອງ" : "ສົ່ງເຖິງທີ່"} </dd>

        <dt>ວິທີຊຳລະ:</dt>
        <dd>{payment === "transfer" ? "ໂອນຜ່ານທະນາຄານ" : "ເງິນສົດ"} </dd>

      </div>

      <div className="total">
        <span>ທັງໝົດ</span>
        <b>{formatKip(total)}</b>
      </div>





      

      {/* <p> my name is <strong>{fullName}</strong></p>
      <p> and my email is  <strong>{email}</strong></p> */}

  
      <button className="submit-btn" onClick={onBackToShop}>← ກັບໄປຮ້ານ</button>
    </div>
  );
}

export default OrderSummary;
