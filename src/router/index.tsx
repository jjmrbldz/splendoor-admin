import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./protected-route";
import { ErrorModal } from "../components";
import {
  CaregiverFormPage,
  CaregiverList, 
  EditRequestedCare, 
  InvoiceList, 
  IssueInvoice, 
  LoginPage, 
  NotFoundPage,
  RequestedCareList, 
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
    ],
    
  },
  { path: "/login", element: <LoginPage /> },
  { path: "*", element: <NotFoundPage /> },
]);

export default router;
