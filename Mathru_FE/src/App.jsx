import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Home from "./pages/Home";
import MidwifeDashboard from "./pages/midwife/Dashboard";
import MotherDashboard from "./pages/mother/Dashboard";
import MidwifeLayout from "./layouts/MIdwifeLayout";
import MotherList from "./pages/midwife/MotherList";
import MotherListDoctor from "./pages/doctor/motherList";
import MotherLayout from "./layouts/MotherLayout";
import AddMother from "./pages/midwife/Addmother";
import EditMother from "./pages/midwife/EditMother";
import MidwifeAppointments from "./pages/midwife/MidwifeAppointments";
import MotherProfile from "./pages/mother/MotherProfile";
import DoctorLayout from "./layouts/DoctorLayout";
import DoctorDashboard from "./pages/doctor/Dashboard";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import BlogManager from "./pages/admin/BlogManager";
import Blogs from "./pages/mother/Blogs";
import AppointmentList from "./pages/doctor/AppointmentList";
import AppointmentMother from "./pages/mother/AppointmentMother";
import AddBlogForm from "./pages/admin/AddBlogForm";
import Analysis from "./pages/midwife/Analysis";
import AddOrEditHealthRecord from "./pages/mother/AddOrEditHealthRecord";
import ChatPage from "./components/ChatPage";
import MidwifeChatList from "./pages/midwife/MidwifeChatList";
import MessageListLayout from "./layouts/MessageListLayout";
import ChatLayout from "./layouts/ChatLayout";
import SearchResultsPage from "./components/SearchResultsPage";

import AdminAnalysis from "./pages/admin/AdminAnalysis";
import MidwifeAnalysis from "./pages/midwife/MidwifeAnalysis";
import DoctorAnalysis from "./pages/doctor/DoctorAnalysis";
import MotherAnalysis from "./pages/mother/MotherAnalysis";

import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        {/* Midwife Protected Routes */}
        <Route
          path="/midwife/dashboard"
          element={
            <PrivateRoute>
              <MidwifeLayout>
                <MidwifeDashboard />
              </MidwifeLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/midwife/mothers"
          element={
            <PrivateRoute>
              <MidwifeLayout>
                <MotherList />
              </MidwifeLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/midwife/mothers/add"
          element={
            <PrivateRoute>
              <MidwifeLayout>
                <AddMother />
              </MidwifeLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/midwife/mothers/edit/:id"
          element={
            <PrivateRoute>
              <MidwifeLayout>
                <EditMother />
              </MidwifeLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/midwife/appointments"
          element={
            <PrivateRoute>
              <MidwifeLayout>
                <MidwifeAppointments />
              </MidwifeLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/midwife/mothers/profile/:id"
          element={
            <PrivateRoute>
              <MidwifeLayout>
                <MotherProfile />
              </MidwifeLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/midwife/blogs"
          element={
            <MidwifeLayout>
              <Blogs />
            </MidwifeLayout>
          }
        />
        <Route
          path="/midwife/analysis"
          element={
            <PrivateRoute>
              <MidwifeLayout>
                <MidwifeAnalysis />
              </MidwifeLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/midwife/chats"
          element={
            <PrivateRoute>
              <MessageListLayout>
                <MidwifeChatList />
              </MessageListLayout>
            </PrivateRoute>
          }
        />

        {/* Mother Protected Routes */}
        <Route
          path="/mother/dashboard"
          element={
            <PrivateRoute>
              <MotherLayout>
                <MotherDashboard />
              </MotherLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/mother/blogs"
          element={
            <MotherLayout>
              <Blogs />
            </MotherLayout>
          }
        />
        <Route
          path="/mother/appointments"
          element={
            <PrivateRoute>
              <MotherLayout>
                <AppointmentMother />
              </MotherLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/mother/analysis"
          element={
            <PrivateRoute>
              <MotherLayout>
                <MotherAnalysis />
              </MotherLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/midwife/mothers/:motherId/records/new"
          element={<AddOrEditHealthRecord />}
        />
        <Route
          path="/midwife/mothers/:motherId/records/edit/:recordId"
          element={<AddOrEditHealthRecord />}
        />

        {/* Doctor Protected Routes */}
        <Route
          path="/doctor/dashboard"
          element={
            <PrivateRoute>
              <DoctorLayout>
                <DoctorDashboard />
              </DoctorLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/doctor/mothers"
          element={
            <PrivateRoute>
              <DoctorLayout>
                <MotherListDoctor />
              </DoctorLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/doctor/appointments"
          element={
            <PrivateRoute>
              <DoctorLayout>
                <AppointmentList />
              </DoctorLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/doctor/mothers/profile/:id"
          element={
            <PrivateRoute>
              <DoctorLayout>
                <AppointmentList />
              </DoctorLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/doctor/analysis"
          element={
            <PrivateRoute>
              <DoctorLayout>
                <DoctorAnalysis />
              </DoctorLayout>
            </PrivateRoute>
          }
        />

        {/* Admin Protected Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/blog-mangement"
          element={
            <PrivateRoute>
              <AdminLayout>
                <BlogManager />
              </AdminLayout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/blogs/add"
          element={
            <PrivateRoute>
              <AdminLayout>
                <AddBlogForm />
              </AdminLayout>
            </PrivateRoute>
          }
        />

        {/* Add other layouts/routes here */}

        <Route
          path="midwife/chat/:otherUserId"
          element={
            <PrivateRoute>
              <ChatLayout>
                <ChatPage />
              </ChatLayout>
            </PrivateRoute>
          }
        />

        <Route path="/search-results" element={<SearchResultsPage />} />

        <Route path="/admin/analysis" element={<AdminAnalysis />} />
        {/* <Route path="/midwife/analysis" element={<MidwifeAnalysis />} /> */}
        <Route path="/doctor/analysis" element={<DoctorAnalysis />} />
        <Route path="/mother/analysis" element={<MotherAnalysis />} />

        {/* <Route path="midwife/chat/:otherUserId" element={<ChatPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
