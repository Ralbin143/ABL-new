import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import companyLogo from '@/images/Asset1.png';
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from '@/shared/config/firebase';
import Login from '@/features/auth/components/Login';
import Cookies from "js-cookie";
import "./header.css";
import { useSelector } from "react-redux";
import { apiClient } from '@/shared/api/apiClient';
import { GET_WALLET_BALANCE } from '@/shared/config/apiConst';
import { io } from "socket.io-client";
import { BACKEND_BASE_URL } from '@/shared/config/apiConst';
import { FaRegCircleUser } from "react-icons/fa6";
import { IoCarOutline } from "react-icons/io5";
import { GrMoney } from "react-icons/gr";
import { PiUsersThree } from "react-icons/pi";
import { HiOutlineLogout } from "react-icons/hi";
import AppModal from '@/shared/ui/AppModal';
import {
  setAuthFormTitle,
  setAuthModalContainerType,
} from '@/store/AuthStateSlice';
import { useDispatch } from "react-redux";

function Header() {
  const Navigate = useNavigate();
  const dispatch = useDispatch();

  const topbarStyle = {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "start",
    padding: "10px",
    color: "#fff",
  };
  const topbarLogoStyle = {
    width: "115px",
  };

  const { authRefreshs } = useSelector((state) => state?.authRefresh);

  console.log(authRefreshs);

  // eslint-disable-next-line
  const [photo, setPhoto] = useState(false || Cookies.get("photoURL"));

  useEffect(() => {
    if (authRefreshs) {
      setPhoto(Cookies.get("photoURL"));
    }
    if (!authRefreshs) {
      handleCloseModal();
    }
  }, [authRefreshs]);

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const userData = React.useMemo(() => {
    try {
      const data = Cookies.get("udtl");
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }, [authRefreshs]);

  const logoutAction = async () => {
    try {
      await signOut(auth);
      Cookies.remove("photoURL");
      Cookies.remove("udtl");
      localStorage.clear();
      sessionStorage.clear();
      setPhoto(false);
      Navigate("/", { replace: true });
      // window.location.reload();
    } catch (error) {}
  };

  const [openModal, setOpenModal] = React.useState(false);
  const handleOpenModal = () => {
    dispatch(setAuthModalContainerType("login"));
    dispatch(setAuthFormTitle("Sign In"));
    setOpenModal(true);
  };
  const handleCloseModal = () => setOpenModal(false);
  const [walletBalance, setWalletBalance] = useState("");

  useEffect(() => {
    if (authRefreshs) {
      setPhoto(Cookies.get("photoURL"));
    }
  }, [authRefreshs]);

  useEffect(() => {
    loadWalletBalance();
    loadWalletBalanceBySocket();
  }, []);

  const loadWalletBalanceBySocket = () => {
    const socket = io(`${BACKEND_BASE_URL}/wallet`, {
      transports: ["websocket"],
    });

    try {
      let custId = JSON.parse(Cookies.get("udtl"))?.uid || "";

      if (custId) {
        socket.on("connect", () => {
          socket.emit("getWalletBalance", JSON.parse(Cookies.get("udtl"))?.uid);
        });

        socket.on("walletBalance", (value) => {
          let uid = JSON.parse(Cookies.get("udtl")).uid;

          if (value[0]?.user_id == uid) {
            setWalletBalance(value[0]?.wallet_balance);
          } else {
            return;
          }
        });
      }
    } catch (error) {
      return;
    }
  };

  const loadWalletBalance = async () => {
    try {
      const data = {
        cust_id: JSON.parse(Cookies.get("udtl")).uid,
      };
      apiClient.post(GET_WALLET_BALANCE, data).then((result) => {
        const balance = result.data;
        setWalletBalance(balance[0]?.wallet_balance);
      });
    } catch (error) {
      return console.log(error);
    }
  };

  return (
    <div className="xheader">
      <div
        style={topbarStyle}
        className="container d-flex align-items-center mnuhdrpd"
      >
        <Link to="https://allblacklimoseattle.com">
          <div className="text-white">
            <img src={companyLogo} alt="" style={topbarLogoStyle} />
          </div>
        </Link>
        <div className="header-menu">
          <div style={{ fontSize: "16px" }} onClick={() => Navigate("/")}>
            Home
          </div>
          <div
            style={{ fontSize: "16px" }}
            onClick={() =>
              (window.location.href = `${process.env.REACT_APP_URL}/about-us/`)
            }
          >
            About us
          </div>
          <div
            style={{ fontSize: "16px" }}
            onClick={() =>
              (window.location.href = `${process.env.REACT_APP_URL}/services/`)
            }
          >
            Services
          </div>
          <div
            style={{ fontSize: "16px" }}
            onClick={() =>
              (window.location.href = `${process.env.REACT_APP_URL}/contact`)
            }
          >
            Contact
          </div>
        </div>

        <React.Fragment>
          {photo ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <Tooltip title="Account settings">
                <IconButton
                  onClick={handleClick}
                  size="small"
                  sx={{ ml: 2 }}
                  aria-controls={open ? "account-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? "true" : undefined}
                >
                  {Cookies.get("photoURL") === "No Image" ? (
                    <div className="d-flex  gap-2 align-items-center userAvatarClass mnusdfadasdadfaa">
                      <Avatar>
                        {userData ? userData?.fullName?.charAt(0) : ""}
                      </Avatar>
                      <div className="d-flex flex-column  align-items-start ">
                        <span
                          className="mnuhdrusrtxt"
                          style={{
                            fontSize: "12px",
                            color: "white",
                            fontWeight: "bold",
                          }}
                        >
                          {userData?.fullName || ""}
                        </span>
                        <span
                          className="mnuhdrusrtxt"
                          style={{
                            fontSize: "12px",
                            color: "white",
                          }}
                        >
                          {userData?.email || ""}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="d-flex  gap-2 align-items-center userAvatarClass mnusdfadasdadfaa">
                      <Avatar
                        src={Cookies.get("photoURL")}
                        style={{ width: "30px", height: "30px" }}
                      />

                      <div className="d-flex flex-column  align-items-start ">
                        <span
                          className="mnuhdrusrtxt"
                          style={{
                            fontSize: "12px",
                            color: "white",
                            fontWeight: "bold",
                          }}
                        >
                          {userData?.fullName || ""}
                        </span>
                        <span
                          className="mnuhdrusrtxt"
                          style={{
                            fontSize: "12px",
                            color: "white",
                          }}
                        >
                          {userData?.email || ""}
                          {/* {JSON.parse(Cookies.get("udtl"))?.email || ""} */}
                        </span>
                      </div>
                    </div>
                  )}
                </IconButton>
              </Tooltip>
            </Box>
          ) : (
            <div
              onClick={() => handleOpenModal()}
              className="d-flex gap-2 align-items-center"
              style={{ cursor: "pointer" }}
            >
              <FaRegCircleUser />

              <span>Sign in</span>
            </div>
          )}

          <Menu
            anchorEl={anchorEl}
            id="account-menu"
            open={open}
            onClose={handleClose}
            onClick={handleClose}
            PaperProps={{
              elevation: 0,
              sx: {
                overflow: "visible",
                filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                padding: "10px",

                "& .MuiAvatar-root": {
                  width: 32,
                  height: 32,
                  ml: -0.5,
                  mr: 1,
                },
                "&:before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: "background.paper",
                  transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 99,
                },
              },
            }}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
          >
            <Link to="/Profile">
              <MenuItem
                onClick={handleClose}
                style={{ fontSize: "14px", color: "#000", padding: "5px 0px" }}
              >
                <ListItemIcon
                  style={{
                    width: "30px",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <FaRegCircleUser color="black" width={"20px"} />
                </ListItemIcon>
                <div style={{ fontSize: "14px", padding: "0 10px" }}>
                  Profile
                </div>
              </MenuItem>
            </Link>
            <Link to="/rides">
              <MenuItem
                onClick={handleClose}
                style={{ fontSize: "14px", color: "#000", padding: "5px 0px" }}
              >
                <ListItemIcon
                  color="black"
                  width={"20px"}
                  style={{
                    width: "30px",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <IoCarOutline size={20} color="black" />
                </ListItemIcon>

                <div style={{ fontSize: "14px", padding: "0 10px" }}>Rides</div>
              </MenuItem>
            </Link>
            <Link to="/refer_and_earn" style={{ color: "#000" }}>
              <MenuItem
                onClick={handleClose}
                style={{ fontSize: "14px", color: "#000", padding: "5px 0px" }}
              >
                <ListItemIcon
                  color="black"
                  width={"20px"}
                  style={{
                    width: "30px",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <PiUsersThree size={20} color="black" />
                </ListItemIcon>
                <div style={{ fontSize: "14px", padding: "0 10px" }}>
                  Refer & Earn
                </div>
              </MenuItem>
            </Link>
            <MenuItem
              // onClick={handleClose}
              style={{ fontSize: "14px", color: "#000", padding: "5px 0px" }}
            >
              <ListItemIcon
                color="black"
                width={"20px"}
                style={{
                  width: "30px",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <GrMoney />
              </ListItemIcon>
              <div className="d-flex justify-content-between w-100 align-items-center">
                <div
                  style={{
                    fontSize: "14px",
                    padding: "0 10px",
                  }}
                >
                  Rewards
                </div>
                <small
                  style={{
                    background: "#fff2ad",
                    padding: "2px 14px",
                    borderRadius: "50px",
                    color: "#ff5e00",
                    fontWeight: "500",
                  }}
                >
                  ${" "}
                  {walletBalance === null ||
                  walletBalance === "" ||
                  walletBalance === undefined
                    ? 0
                    : walletBalance}
                </small>
              </div>
            </MenuItem>

            <Divider />
            <MenuItem
              onClick={() => logoutAction()}
              style={{ fontSize: "14px", color: "#000", padding: "5px 0px" }}
            >
              <ListItemIcon
                color="black"
                width={"20px"}
                style={{
                  width: "30px",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <HiOutlineLogout size={20} color="black" />
              </ListItemIcon>
              <div style={{ fontSize: "14px", padding: "0 10px" }}>Logout</div>
            </MenuItem>
          </Menu>
        </React.Fragment>

        <AppModal
          centered
          footer={false}
          open={openModal}
          onCancel={handleCloseModal}
        >
          <Login isOpen={openModal} />
        </AppModal>
      </div>
    </div>
  );
}

export default Header;
