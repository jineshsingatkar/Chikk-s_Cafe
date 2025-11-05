# **App Name**: Chikk's Cafe

## Core Features:

- Dashboard KPIs: Display key performance indicators such as total orders, average order value, and peak hours.
- Daily Revenue Chart: Visualize daily revenue trends using fl_chart library.
- Table Management: Manage tables with QR code generation for each table (linking to customer menu with table ID) and status updates.
- Real-time Order Feed: Utilize a Firestore listener to display new orders instantly as they are placed by customers.
- FCM Notifications: Send high-priority push notifications to staff devices when new orders are created with status 'New'.
- Menu Display: Display menu items fetched from Firestore, categorized, with prices for customers. The system needs to be able to import menu details to the backend using CSV file.
- Order Submission: Allow customers to place orders, submitting them to the `/orders` collection, including table ID and setting status to 'New'.

## Style Guidelines:

- Primary color: Dark teal (#008080) to represent trustworthiness and clarity, nodding to the request for a teal-focused palette.
- Background color: Very dark blue (#191970) for a professional and data-driven dashboard aesthetic in dark mode, with 20% saturation and appropriate brightness.
- Accent color: Sky blue (#87CEEB) to provide contrast for calls to action and highlights. Chosen as the color of the sky, it represents a future state and can symbolize the 'promise' inherent to user action.
- Body and headline font: 'Inter', a sans-serif font for a modern and clean UI. It offers a neutral look, suitable for a data-driven dashboard.
- Use minimalist, professional icons representing table management, orders, and menu items.
- Employ a responsive card-based layout for both the staff and customer interfaces.
- Implement subtle transitions and animations for loading states and order updates.