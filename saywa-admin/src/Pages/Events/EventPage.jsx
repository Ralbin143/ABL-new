import { Button, Empty, Input, Modal, Spin, Table } from "antd";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import {
  ADD_EVENT_SETTING_ITEM,
  GET_EVENT_SETTING_ITEM,
  UPDATE_EVENT_SETTING_ITEM,
} from "../../store/EventSettings/EventSettingsSlice";
import { useState } from "react";

function EventPage() {
  const dispatch = useDispatch();

  const { isLoading, eventSettingsList } = useSelector(
    (state) => state?.eventSettings
  );

  useEffect(() => {
    dispatch(GET_EVENT_SETTING_ITEM());
  }, []);

  const [drawerState, setDrawerState] = useState(false);
  const [editDrawerState, setEditDrawerState] = useState(false);
  const [eventName, setEventName] = useState("");
  const [id, setId] = useState("");

  const openDrawer = () => {
    setDrawerState(true);
  };

  const openEditDrawer = (item) => {
    setEventName(item.eventName);
    setId(item._id);
    setEditDrawerState(true);
  };

  const closeDrawer = () => {
    setEditDrawerState(false);
    setDrawerState(false);
    setEventName("");
    setId("");
  };

  const addData = () => {
    const data = {
      eventName: eventName,
    };
    dispatch(ADD_EVENT_SETTING_ITEM(data));
    closeDrawer();
  };

  const updateData = () => {
    const data = {
      id: id,
      eventName: eventName,
    };
    dispatch(UPDATE_EVENT_SETTING_ITEM(data));
    closeDrawer();
  };

  return (
    <div className="main-containers">
      <div className="d-flex justify-content-between">
        <div>
          <Input.Search placeholder="Search Event" />
        </div>
        <div>
          <Button onClick={openDrawer}>Add</Button>
        </div>
      </div>
      <div className="mt-4">
        <div className="text-center">
          {isLoading ? (
            <div className="text-center my-5">
              <Spin />
            </div>
          ) : eventSettingsList.length === 0 ? (
            <Empty />
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2,1fr)",
                gap: "20px",
              }}
            >
              {eventSettingsList.map((item) => (
                <div
                  key={item._id}
                  className="d-flex justify-content-between align-items-cente border-all"
                  style={{
                    border: "1px solid rgb(216, 216, 216)",
                    padding: "10px",
                    borderRadius: "5px",
                  }}
                >
                  <div
                    className="w-100 text-start"
                    style={{ fontSize: "16px" }}
                  >
                    {item.eventName}
                  </div>
                  <div>
                    <Button
                      onClick={() => {
                        openEditDrawer(item);
                      }}
                    >
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Modal
        centered
        title="Add Item"
        open={drawerState}
        onOk={addData}
        onCancel={closeDrawer}
      >
        <label>Event Name</label>
        <Input
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          placeholder="Event Name"
        />
      </Modal>
      <Modal
        centered
        title="Add Item"
        open={editDrawerState}
        onOk={updateData}
        onCancel={closeDrawer}
      >
        <label>Event Name</label>
        <Input
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          placeholder="Event Name"
        />
      </Modal>
    </div>
  );
}

export default EventPage;
