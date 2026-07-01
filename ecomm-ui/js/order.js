async function placeOrder(userId, productQuantities, totalAmount) {
  const response = await fetch(`${BASE_URL}/order/placeorder/${userId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productQuantities, totalAmount }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "Failed to place order");
  }

  return await response.json();
}

async function getAllOrders() {
  const response = await fetch(`${BASE_URL}/order/allOrder`);
  if (!response.ok) throw new Error("Failed to fetch orders");
  return await response.json();
}

async function getUserOrders(userId) {
  const response = await fetch(`${BASE_URL}/order/getOrder/${userId}`);
  
  if (!response.ok) throw new Error("Failed to fetch user orders");
  result= await response.json();
  console.log(result);
  return result;
}
