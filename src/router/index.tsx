import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./protected-route";
import { ErrorModal } from "../components";
import {
  CaregiverFormPage,
  CaregiverList, 
  ClientList, 
  EditRequestedCare, 
  InvoiceList, 
  IssueInvoice, 
  LoginPage, 
  NotFoundPage,
  PaymentTransactionList,
  RequestedCareList,
  ReviewList, 
} from "@/pages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoute />,
    errorElement: <ErrorModal />,
    children: [
      { 
        index: true, 
        element: <CaregiverList /> 
      },
      {
        path: 'caregivers',
        children: [
          {
            index: true,
            element: <CaregiverList />
          },
          {
            path: 'create',
            element: <CaregiverFormPage />,
          },
          {
            path: 'edit/:id',
            element: <CaregiverFormPage />,
          },
        ]
      },
      {
        path: 'care-plan',
        children: [
          {
            index: true,
            element: <RequestedCareList />
          },
          {
            path: 'edit/:id',
            element: <EditRequestedCare />,
          },
        ]
      },
      {
        path: 'invoice',
        children: [
          {
            index: true,
            element: <InvoiceList />
          },
          {
            path: 'issue/:requestedCareId',
            element: <IssueInvoice />,
          },
        ]
      },
      {
        path: 'reviews',
        children: [
          {
            index: true,
            element: <ReviewList />
          },
        ]
      },
      {
        path: 'clients',
        children: [
          {
            index: true,
            element: <ClientList />
          },
        ]
      },
      {
        path: 'payments',
        children: [
          {
            index: true,
            element: <PaymentTransactionList />
          },
        ]
      },
    ],
    
  },
  { path: "/login", element: <LoginPage /> },
  { path: "*", element: <NotFoundPage /> },
]);

export default router;
