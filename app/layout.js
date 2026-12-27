/* =====================================================================
   ROOT LAYOUT — SHIVAY RESTAURANT (100% Pure Vegetarian)
   Chhatikara, Radhakund Road, Ral (Mathura / Vrindavan, Uttar Pradesh)
   ===================================================================== */

export const metadata = {
  title: "SHIVAY RESTAURANT | AI Review Generator",
  description:
    "Share your experience with SHIVAY RESTAURANT at Chhatikara, Radhakund Road, Ral — 100% Pure Vegetarian Special & Delux Thali, Paneer dishes, Dal Makhani, Soya Chaap, Paneer & Mushroom Tikka, Veg Biryani & Pulao, Chinese & Noodles, Pasta, Sandwiches, Paratha Breakfast, Kulhad Tea and creamy Cold Coffee.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#f8f1ea",
        }}
      >
        {children}
      </body>
    </html>
  );
}
