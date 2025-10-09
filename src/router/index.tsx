import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./protected-route";
import { ErrorModal } from "../components";
import {
  CaregiverFormPage,
  CaregiverList, 
  LoginPage, 
  NotFoundPage, 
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
    ],
    
  },
  { path: "/login", element: <LoginPage /> },
  { path: "*", element: <NotFoundPage /> },
]);

export default router;
