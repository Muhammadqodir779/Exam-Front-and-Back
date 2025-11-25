// import React, { useState, useEffect } from "react";
// import { TextField, Button, Box, MenuItem } from "@mui/material";
// import axios from "axios";

// const OrderForm = ({ onOrderAdded, selectedOrder, onCancel, onSearch }) => {
//   const [formData, setFormData] = useState({
//     customer_id: "",
//     product_id: "",
//     quantity: "",
//     total: "",
//   });
//   const [search, setSearch] = useState("");
//   const [customers, setCustomers] = useState([]);
//   const [products, setProducts] = useState([]);

//   // Load customers and products from backend
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [custRes, prodRes] = await Promise.all([
//           axios.get("http://localhost:3333/api/customers"),
//           axios.get("http://localhost:3333/api/products"),
//         ]);
//         setCustomers(custRes.data);
//         setProducts(prodRes.data);
//       } catch (err) {
//         console.error("Failed to load customers/products:", err);
//       }
//     };
//     fetchData();
//   }, []);

//   // If editing existing order
//   useEffect(() => {
//     if (selectedOrder) {
//       setFormData({
//         customer_id: selectedOrder.customer_id,
//         product_id: selectedOrder.product_id,
//         quantity: selectedOrder.quantity,
//         total: selectedOrder.total_price,
//       });
//     }
//   }, [selectedOrder]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (selectedOrder) {
//         // Update existing order
//         await axios.put(
//           `http://localhost:3333/api/orders/${selectedOrder.id}`,
//           formData
//         );
//       } else {
//         // Create new order
//         await axios.post("http://localhost:3333/api/orders", formData);
//       }

//       setFormData({ customer_id: "", product_id: "", quantity: "", total: "" });
//       onOrderAdded(); // refresh list
//     } catch (err) {
//       console.error("Failed to save order:", err);
//     }
//   };

//   const handleSearchChange = (e) => {
//     const value = e.target.value;
//     setSearch(value);
//     onSearch(value);
//   };

//   return (
//     <>
//       <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
//         <TextField
//           label="Search orders (customer/product)"
//           variant="outlined"
//           size="small"
//           value={search}
//           onChange={handleSearchChange}
//           sx={{ width: "70%" }}
//         />
//       </Box>

//       <Box
//         component="form"
//         onSubmit={handleSubmit}
//         sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}
//       >
//         <TextField
//           select
//           label="Customer"
//           name="customer_id"
//           value={formData.customer_id}
//           onChange={handleChange}
//           required
//         >
//           <MenuItem value="">Select Customer</MenuItem>
//           {customers.map((c) => (
//             <MenuItem key={c.id} value={c.id}>
//               {c.name}
//             </MenuItem>
//           ))}
//         </TextField>

//         <TextField
//           select
//           label="Product"
//           name="product_id"
//           value={formData.product_id}
//           onChange={handleChange}
//           required
//         >
//           <MenuItem value="">Select Product</MenuItem>
//           {products.map((p) => (
//             <MenuItem key={p.id} value={p.id}>
//               {p.name}
//             </MenuItem>
//           ))}
//         </TextField>

//         <TextField
//           label="Quantity"
//           name="quantity"
//           type="number"
//           value={formData.quantity}
//           onChange={handleChange}
//           required
//         />

//         <TextField
//           label="Total Price"
//           name="total"
//           type="number"
//           value={formData.total}
//           onChange={handleChange}
//           required
//         />

//         <Box sx={{ display: "flex", gap: 1 }}>
//           <Button type="submit" variant="contained" color="primary">
//             {selectedOrder ? "Update Order" : "Add Order"}
//           </Button>
//           {selectedOrder && (
//             <Button variant="outlined" color="error" onClick={onCancel}>
//               Cancel
//             </Button>
//           )}
//         </Box>
//       </Box>
//     </>
//   );
// };

// export default OrderForm;


import React, { useState, useEffect } from "react";
import { TextField, Button, Box, MenuItem } from "@mui/material";
import axios from "axios";

const OrderForm = ({ onOrderAdded, selectedOrder, onCancel, onSearch }) => {
  const [formData, setFormData] = useState({
    customer_id: "",
    product_id: "",
    quantity: "",
  });
  const [search, setSearch] = useState("");
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  // Load customers and products
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [custRes, prodRes] = await Promise.all([
          axios.get("http://localhost:3333/api/customers"),
          axios.get("http://localhost:3333/api/products"),
        ]);
        setCustomers(custRes.data);
        setProducts(prodRes.data);
      } catch (err) {
        console.error("Failed to load customers/products:", err);
      }
    };
    fetchData();
  }, []);

  // If editing
  useEffect(() => {
    if (selectedOrder) {
      setFormData({
        customer_id: selectedOrder.customer_id,
        product_id: selectedOrder.product_id,
        quantity: selectedOrder.quantity,
      });
    }
  }, [selectedOrder]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Total hisoblash (product tanlanganda)
  const calculateTotal = () => {
    const product = products.find((p) => p.id === Number(formData.product_id));
    if (product && formData.quantity) {
      return product.price * formData.quantity;
    }
    return 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const total = calculateTotal(); // avtomatik hisoblash

      if (selectedOrder) {
        await axios.put(
          `http://localhost:3333/api/orders/${selectedOrder.id}`,
          { ...formData, total }
        );
      } else {
        await axios.post("http://localhost:3333/api/orders", {
          ...formData,
          total,
        });
      }

      setFormData({ customer_id: "", product_id: "", quantity: "" });
      onOrderAdded();
    } catch (err) {
      console.error("Failed to save order:", err);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value);
  };

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <TextField
          label="Search orders (customer/product)"
          variant="outlined"
          size="small"
          value={search}
          onChange={handleSearchChange}
          sx={{ width: "70%" }}
        />
      </Box>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}
      >
        <TextField
          select
          label="Customer"
          name="customer_id"
          value={formData.customer_id}
          onChange={handleChange}
          required
        >
          <MenuItem value="">Select Customer</MenuItem>
          {customers.map((c) => (
            <MenuItem key={c.id} value={c.id}>
              {c.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Product"
          name="product_id"
          value={formData.product_id}
          onChange={handleChange}
          required
        >
          <MenuItem value="">Select Product</MenuItem>
          {products.map((p) => (
            <MenuItem key={p.id} value={p.id}>
              {p.name} — ${p.price}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Quantity"
          name="quantity"
          type="number"
          value={formData.quantity}
          onChange={handleChange}
          required
        />

        {/* Faqat ko‘rsatish uchun (readonly) total */}
        <TextField
          label="Calculated Total"
          value={calculateTotal()}
          InputProps={{ readOnly: true }}
        />

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button type="submit" variant="contained" color="primary">
            {selectedOrder ? "Update Order" : "Add Order"}
          </Button>
          {selectedOrder && (
            <Button variant="outlined" color="error" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </Box>
      </Box>
    </>
  );
};

export default OrderForm;
