import { MoreVertical, Pin } from "lucide-react";
import { Button } from "@/components/ui/button";

const orders = [
  { title: "Pernikahan Steve & Alex", time: "Waktu pemesanan", username: "Username", status: "Pernikahan, COD" },
  { title: "Pernikahan Steve & Alex", time: "Waktu pemesanan", username: "Username", status: "Tenggat Countdown" },
  { title: "Pernikahan Steve & Alex", time: "Waktu pemesanan", username: "Username", status: "Tenggat Countdown" },
  { title: "Pernikahan Steve & Alex", time: "Waktu pemesanan", username: "Username", status: "Tenggat Countdown" },
];

export default function ImportantOrders() {
  return (
    <section className="panel orders-panel" id="orders" aria-labelledby="orders-heading">
      <div className="section-heading orders-heading">
        <h2 id="orders-heading">Important Orders</h2>
        <Button variant="ghost" size="icon" type="button" aria-label="Menu pesanan"><MoreVertical size={20} aria-hidden="true" /></Button>
      </div>
      <div className="orders-list">
        {orders.map((order, index) => (
          <article className="order-card" key={`${order.title}-${index}`}>
            <div className="order-top">
              <div><h3>{order.title}</h3><span>{order.time}</span></div>
              <div className="order-actions"><Pin size={17} aria-hidden="true" /><MoreVertical size={18} aria-hidden="true" /></div>
            </div>
            <div className="order-bottom">
              <span>{order.username}</span>
              <div><span>{order.status}</span><strong>Status Order</strong></div>
            </div>
          </article>
        ))}
      </div>
      <Button className="see-more" variant="ghost" type="button">See more orders <span aria-hidden="true"> &gt;</span></Button>
    </section>
  );
}