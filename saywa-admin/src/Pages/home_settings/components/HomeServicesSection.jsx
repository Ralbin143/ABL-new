import { Button, Input, Modal, Popconfirm, Upload } from "antd";
import React, { useEffect, useState } from "react";
import { IMAGE_BASE_URL_HOME } from "../../../Const/ApiConst";
import UploadComponent from "./ImageUploadComponent";
import { IoIosCloseCircle } from "react-icons/io";
import { useDispatch } from "react-redux";
import { GET_HERO_SECTION_SLICE_ITEM } from "../../../store/HeroSection/HeroSectionSlice";
import { useSelector } from "react-redux";

function HomeServicesSection() {
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [modelItemTitle, setModelItemTitle] = useState("");
  const [modelItemDescription, setmodelItemDescription] = useState("");
  const [modelItemImage, setModelItemImage] = useState([]);
  const [servicesList, setServicesList] = useState([]);

  const { heroSectionList, isLoading } = useSelector(
    (state) => state?.homeService
  );

  useEffect(() => {
    dispatch(GET_HERO_SECTION_SLICE_ITEM());
  }, []);

  const clearImageAction = () => {
    setImage([]);
  };
  const clearImageActionModel = () => {
    setModelItemImage([]);
  };

  const setOpenModalDialog = (value) => {
    setOpenModal(value);
  };

  const addToList = () => {
    const data = {
      title: modelItemTitle,
    };
    setServicesList([...servicesList, data]);
    setOpenModal(false);
    setmodelItemDescription("");
    setModelItemTitle("");
    setModelItemImage([]);
  };

  const removeItem = (id) => {
    const data = servicesList.filter((data, index) => index !== id);
    setServicesList(data);
  };

  const saveData = () => {
    const data = {
      id: "",
      image,
      title,
      description,
      servicesList,
    };
  };

  return (
    <div
      style={{
        boxShadow: " rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
        padding: "10px",
        borderRadius: "10px",
      }}
    >
      <h4>Services Section</h4>
      <div className="d-flex flex-column gap-3">
        <div className="d-flex flex-column">
          <lable>Image</lable>
          <UploadComponent
            clearImage={clearImageAction}
            image={image}
            onChange={(value) => setImage(IMAGE_BASE_URL_HOME + value)}
          />
        </div>
        <div className="d-flex flex-column">
          <lable>Title</lable>
          <Input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="d-flex flex-column">
          <lable>Description</lable>
          <Input.TextArea
            rows={6}
            placeholder="Title"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {servicesList.map((res, i) => (
            <div
              style={{
                border: "1px solid grey",
                background: "#e5e5e5",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                width: "250px",
                height: "250px",
                position: "relative",
              }}
              key={i}
            >
              <div style={{ position: "absolute", top: "0", right: "3px" }}>
                <Popconfirm onConfirm={() => removeItem(i)} title="Delete?">
                  <IoIosCloseCircle color="red" size={20} />
                </Popconfirm>
              </div>
              {res?.title}
            </div>
          ))}
          <div
            style={{
              border: "1px solid grey",
              background: "#e5e5e5",
              borderRadius: "10px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              width: "250px",
              height: "250px",
            }}
            onClick={() => setOpenModalDialog(true)}
          >
            Add Service
          </div>
        </div>
      </div>
      <div className="text-center mt-3">
        <Button type="primary" onClick={saveData}>
          Save
        </Button>
      </div>

      <Modal
        title="Add Service"
        centered
        open={openModal}
        onCancel={() => setOpenModal(false)}
        onOk={() => addToList()}
      >
        <div className="d-flex flex-column gap-2">
          <UploadComponent
            clearImage={clearImageActionModel}
            image={modelItemImage}
            onChange={(value) => setModelItemImage(IMAGE_BASE_URL_HOME + value)}
          />
          <Input
            placeholder="Title"
            value={modelItemTitle}
            onChange={(e) => setModelItemTitle(e.target.value)}
          />
          <Input.TextArea
            rows={5}
            placeholder="Description"
            value={modelItemDescription}
            onChange={(e) => setmodelItemDescription(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
}

export default HomeServicesSection;
