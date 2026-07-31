import "./topbar.css";
import { PiSignOutBold } from "react-icons/pi";
import { GiHamburgerMenu } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { toggleSidebar } from "./store/appSlice";

function TopBar() {
  const dispatch = useDispatch();
  const { isSidebarOpen } = useSelector((state) => state.app);

  const logout = () => {
    sessionStorage.clear();
    window.location.reload();
  };
  return (
    <div className="topbar p-3" style={{ background: "black" }}>
      <div className="w-100 text-end d-flex justify-content-between align-items-center">
        <GiHamburgerMenu
          size={30}
          onClick={() => dispatch(toggleSidebar(!isSidebarOpen))}
        />
        <PiSignOutBold
          style={{ fontSize: "30px", cursor: "pointer" }}
          onClick={logout}
        />
      </div>
    </div>
  );
}

export default TopBar;
