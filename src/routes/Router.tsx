import { Routes, Route } from "react-router-dom";
import { Login } from "../pages/Login";
import { Home } from "../pages/Home";
import { Regist } from "../pages/Regist";
import { NotFound } from "../pages/NotFound";
import { UserManagement } from "../pages/UserManagement";
import { PasswordReset } from "../pages/PasswordReset";
import { Campaign } from "../pages/Campaign";
import { CampaignEddit } from "../pages/CampaignEddit";
import { Penalty } from "../pages/Penalty";
import { Notepad } from "../pages/Notepad";
import { Shift } from "../pages/Shift";
import { ShiftEddit } from "../pages/ShiftEddit";
import { Announce } from "../pages/Announce";
import { AnnounceEddit } from "../pages/AnnounceEddit";
import { NewPassword } from "../pages/NewPassword";
import { ProtectedRoute } from "./ProtectedRoute";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/regist" element={<Regist />} />
      <Route path="/passwordreset" element={<PasswordReset />} />
      <Route path="*" element={<NotFound />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/usermanagement" element={<UserManagement />} />
        <Route path="/newpassword" element={<NewPassword />} />
        <Route path="/campaign" element={<Campaign />} />
        <Route path="/campaign/eddit" element={<CampaignEddit />} />
        <Route path="/penalty" element={<Penalty />} />
        <Route path="/notepad" element={<Notepad />} />
        <Route path="/shift" element={<Shift />} />
        <Route path="/shift/eddit" element={<ShiftEddit />} />
        <Route path="/announce" element={<Announce />} />
        <Route path="/announce/eddit" element={<AnnounceEddit />} />
      </Route>
    </Routes>
  );
};
