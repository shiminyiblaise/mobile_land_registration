# Quick Start Guide

## 🚀 Start the App

The app is ready to run! Click the (top-right) to push this over-the-air update to your device.

## 📋 Login Instructions

Use **any password**. The role you select determines which dashboard you access:

### Admin Officer
- Email: `admin@landregistry.gov`
- Access: System overview, all properties, audit logs
just for testing remember to replace with the real user email


### Land Officer  
- Email: `john.smith@landregistry.gov`
- Access: Register lands, verify ownership, process transfers
just for testing remember to replace with the real user email


### Land Owner
- Email: `robert.johnson@email.com`
- Access: View your properties, transfer ownership, transaction history
just for testing remember to replace with the real user email

##  What You Can Do

### Admin Dashboard
- View system statistics
- Browse all registered properties
- Check audit logs
- Monitor pending verifications

### Officer Dashboard
- Register new properties
- Verify land ownership
- Process ownership transfers
- View all records with search

### Owner Dashboard
- See your profile and property list
- Initiate ownership transfers
- View transaction history
- Check property details

## 📱 Testing Flows

1. **Register a Property**: Login as Officer → RegisterLand → Fill form → Submit
2. **Verify Ownership**: Login as Officer → VerifyOwnership → Search by ID → Verify
3. **Transfer Property**: Login as Owner/Officer → TransferOwnership → Select land → Enter new owner
4. **View Records**: Login as any role → ViewLandRecords → Search and paginate
5. **Check History**: Login as Owner → TransactionHistory → View transactions

## 🎨 UI Features

- **Professional Government Theme**: Light green (#2D7856) + white
- **Responsive Design**: Works on phones, tablets, and foldables
- **Intuitive Navigation**: Tab-based dashboards, easy back navigation
- **Real-time Status**: Property status badges (Registered, Pending, etc.)
- **Search & Pagination**: Find properties, paginate results (5 per page)

## 🔗 Ready for Backend Integration

All mock data is centralized in `services/mockData.ts`:
- Replace with real API calls
- Update authentication logic
- Connect document upload endpoints
- Implement search functionality

## 📁 Key Files

- `App.tsx` - Navigation setup
- `lib/theme.ts` - Design system
- `components/` - Reusable UI components
- `screens/` - All app screens
- `services/mockData.ts` - Test data

## ✨ Next Steps

1. Deploy this version and test on your device
2. Customize colors/branding in `lib/theme.ts` if needed
3. Connect to your backend APIs
4. Add real document upload functionality
5. Implement authentication with your server

Happy building! 🚀
