import { useEffect, useState } from "react";

import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import logo from "../Imges/logo.png";
import { useLocation, useNavigate } from "react-router-dom";
import { changeTabIndexState } from "../store/Trips/TripSlice";
import { useDispatch } from "react-redux";
import { GiHamburgerMenu, GiPartyFlags } from "react-icons/gi";
import { useSelector } from "react-redux";
import { toggleSidebar } from "../store/appSlice";
import {
  FaHome,
  FaCar,
  FaUsers,
  FaRoute,
  FaHotel,
  FaCity,
  FaBuilding,
} from "react-icons/fa";
import { FaGears } from "react-icons/fa6";
import { IoPersonSharp } from "react-icons/io5";
import "./sidebar.css";
import { TbRouteSquare } from "react-icons/tb";
import { MdOutlineLibraryAdd, MdTour } from "react-icons/md";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { CiBadgeDollar } from "react-icons/ci";

function Sidebars() {
  const dispatch = useDispatch();
  const pageLocation = useLocation();
  const navigate = useNavigate();

  const { isSidebarOpen } = useSelector((state) => state?.app);

  const [activePath, setActivePath] = useState(pageLocation?.pathname);
  useEffect(() => {
    setActivePath(pageLocation?.pathname);
  }, [pageLocation?.pathname]);

  const logoImage = {
    maxWidth: "150px",
    background: "black",
    padding: "15px",
  };

  return (
    <Sidebar
      collapsed={!isSidebarOpen}
      style={{
        display: isSidebarOpen ? "block" : "none",
        height: "100vh",
        color: "#333",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, zIndex: 1000 }}>
        {/* <GiHamburgerMenu style={{ color: "white", fontSize: "24px", margin: "10px" }} onClick={()=>{dispatch(toggleSidebar())}} /> */}
      </div>
      <div style={{ background: "#000", textAlign: "center", padding: "10px" }}>
        <img src={logo} alt="Logo" style={logoImage} />
      </div>
      <hr />
      <Menu>
        {/* Main Menu Items */}
        <MenuItem
          onClick={() => navigate("/")}
          icon={<FaHome />}
          style={{
            backgroundColor: activePath === "/" ? "#000" : "transparent",
            color: activePath === "/" ? "#fff" : "#333",
          }}
        >
          Dashboard
        </MenuItem>
        <MenuItem
          onClick={() => navigate("/chauffeurs")}
          icon={<FaUsers />}
          style={{
            backgroundColor:
              activePath === "/chauffeurs" ? "#000" : "transparent",
            color: activePath === "/chauffeurs" ? "#fff" : "#333",
          }}
        >
          Chauffeurs
        </MenuItem>
        <MenuItem
          onClick={() => navigate("/users")}
          icon={<IoPersonSharp />}
          style={{
            backgroundColor: activePath === "/users" ? "#000" : "transparent",
            color: activePath === "/users" ? "#fff" : "#333",
          }}
        >
          Users
        </MenuItem>
        <MenuItem
          onClick={() => navigate("/vehicles")}
          icon={<FaCar />}
          style={{
            backgroundColor:
              activePath === "/vehicles" ? "#000" : "transparent",
            color: activePath === "/vehicles" ? "#fff" : "#333",
          }}
        >
          Vehicles
        </MenuItem>
        <MenuItem
          onClick={() => navigate("/packages")}
          icon={<FaRoute />}
          style={{
            backgroundColor:
              activePath === "/packages" ? "#000" : "transparent",
            color: activePath === "/packages" ? "#fff" : "#333",
          }}
        >
          Packages
        </MenuItem>
        <hr />

        {/* Trips Submenu */}

        <MenuItem
          active={activePath === "/trips"}
          onClick={() => navigate("/trips")}
          style={{
            backgroundColor: activePath === "/trips" ? "#000" : "transparent",
            color: activePath === "/trips" ? "#fff" : "#333",
          }}
          icon={<TbRouteSquare />}
        >
          All Trips
        </MenuItem>

        {/* Add Trip Submenu */}
        <SubMenu label="Add Trip" icon={<MdOutlineLibraryAdd />}>
          <MenuItem
            onClick={() => navigate("/new_trips")}
            style={{
              backgroundColor:
                activePath === "/new_trips" ? "#000" : "transparent",
              color: activePath === "/new_trips" ? "#fff" : "#333",
            }}
            icon={<MdTour />}
          >
            One-Way/Round-Trip
          </MenuItem>
          <MenuItem
            onClick={() => navigate("/new_trip_package")}
            style={{
              backgroundColor:
                activePath === "/new_trip_package" ? "#000" : "transparent",
              color: activePath === "/new_trip_package" ? "#fff" : "#333",
            }}
            icon={<GiPartyFlags />}
          >
            Package Trip
          </MenuItem>
          <MenuItem
            onClick={() => navigate("/multi_city_trip")}
            style={{
              backgroundColor:
                activePath === "/multi_city_trip" ? "#000" : "transparent",
              color: activePath === "/multi_city_trip" ? "#fff" : "#333",
            }}
            icon={<FaCity />}
          >
            Multi City Trip
          </MenuItem>

          {/* <MenuItem
            onClick={() => {
              navigate("/new_affliated_booking");
              dispatch(changeTabIndexState(0));
            }}
            style={{
              backgroundColor:
                activePath === "/new_affliated_booking"
                  ? "#000"
                  : "transparent",
              color: activePath === "/new_affliated_booking" ? "#fff" : "#333",
            }}
          >
            Affiliated Trip
          </MenuItem> */}
        </SubMenu>
        <hr />

        {/* Configurations Submenu */}
        <SubMenu label="Configurations" icon={<FaGears />}>
          <MenuItem
            onClick={() => navigate("/settings")}
            style={{
              backgroundColor:
                activePath === "/settings" ? "#000" : "transparent",
              color: activePath === "/settings" ? "#fff" : "#333",
            }}
          >
            Price &amp; Distance
          </MenuItem>
          <MenuItem
            onClick={() => navigate("/tax")}
            style={{
              backgroundColor: activePath === "/tax" ? "#000" : "transparent",
              color: activePath === "/tax" ? "#fff" : "#333",
            }}
          >
            Tax & Offers
          </MenuItem>
          <MenuItem
            onClick={() => navigate("/urls")}
            style={{
              backgroundColor: activePath === "/urls" ? "#000" : "transparent",
              color: activePath === "/urls" ? "#fff" : "#333",
            }}
          >
            Urls
          </MenuItem>
          <MenuItem
            onClick={() => navigate("/event-settings")}
            style={{
              backgroundColor:
                activePath === "/event-settings" ? "#000" : "transparent",
              color: activePath === "/event-settings" ? "#fff" : "#333",
            }}
          >
            Event Settings
          </MenuItem>
          <MenuItem
            onClick={() => navigate("/app-settings")}
            style={{
              backgroundColor:
                activePath === "/app-settings" ? "#000" : "transparent",
              color: activePath === "/app-settings" ? "#fff" : "#333",
            }}
          >
            App Settings
          </MenuItem>
        </SubMenu>
        <SubMenu label="Reports" icon={<HiOutlineDocumentReport />}>
          <MenuItem
            icon={<CiBadgeDollar />}
            onClick={() => navigate("/trip-cost-report")}
          >
            Trip Cost Reports
          </MenuItem>
        </SubMenu>
        <MenuItem
          onClick={() => navigate("/hotels")}
          icon={<FaHotel />}
          style={{
            backgroundColor: activePath.includes("/hotels")
              ? "#000"
              : "transparent",
            color: activePath.includes("/hotels") ? "#fff" : "#333",
          }}
        >
          Hotels
        </MenuItem>
        <MenuItem
          onClick={() => navigate("/partners")}
          icon={<FaBuilding />}
          style={{
            backgroundColor: activePath.includes("/partners") || activePath.includes("/companies")
              ? "#000"
              : "transparent",
            color:
              activePath.includes("/partners") || activePath.includes("/companies")
                ? "#fff"
                : "#333",
          }}
        >
          Partners
        </MenuItem>
      </Menu>
    </Sidebar>
  );
}

export default Sidebars;
