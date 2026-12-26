const $ = (id) => document.getElementById(id);

// Creates an element with some text in it
const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

async function render() {
  const products = await api("/api/products");
  const bag = getBag().filter((item) => products.some((p) => p.id === item.id));
  let total = 0;

  const rows = bag.map((item) => {
    const product = products.find((p) => p.id === item.id);
    total += product.price * item.qty;

    const uk = item.size.match(/\d+/)?.[0];
    const size = uk ? MC.size(uk, { kids: product.who === "kids", women: product.who === "women" }) : item.size;

    const info = make("div", "");
    info.className = "info";
    info.append(make("strong", product.name), make("span", `${size}, R${product.price} each`));

    const button = (label, name, change) => {
      const b = make("button", label);
      b.setAttribute("aria-label", `${name} ${product.name}`);
      b.onclick = () => {
        change();
        setBag(bag.filter((i) => i.qty > 0));
        render();
      };
      return b;
    };

    const row = make("li", "");
    row.append(
      info,
      button("−", "One fewer", () => item.qty--),
      make("span", item.qty),
      button("+", "One more", () => (item.qty = Math.min(10, item.qty + 1))),
      button("Remove", "Remove", () => (item.qty = 0))
    );
    return row;
  });

  $("list").replaceChildren(...rows);
  $("total").textContent = `Total: R${total}`;
  $("summary").hidden = !bag.length;
  $("empty").hidden = !!bag.length;
}

$("order").onclick = async () => {
  try {
    const order = await api("/api/orders", { items: getBag() });
    setBag([]);
    await render();
    $("msg").textContent = `Order ${order.number} received. No payment has been taken.`;
  } catch (e) {
    $("msg").textContent = e.message;
  }
};

render().catch((e) => ($("msg").textContent = e.message));
