import { Button, Input, Spin } from "antd";
import React, { useEffect, useState } from "react";

import UploadComponent from "./ImageUploadComponent";
import { IMAGE_BASE_URL_HOME } from "../../../Const/ApiConst";
import { useDispatch } from "react-redux";
import {
  GET_HERO_SECTION_SLICE_ITEM,
  UPDATE_HERO_SECTION_SLICE_ITEM,
} from "../../../store/HeroSection/HeroSectionSlice";
import { useSelector } from "react-redux";

function HomeHeroSection() {
  const dispatch = useDispatch();

  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const { isLoading, heroSectionList } = useSelector(
    (state) => state?.heroSection
  );

  const clearImageAction = () => {
    setImage([]);
  };

  useEffect(() => {
    dispatch(GET_HERO_SECTION_SLICE_ITEM()).then((value) => {
      if (value.type === "get_hero_section/fulfilled") {
        setImage(value.payload[0].image);
        setTitle(value.payload[0].title);
        setDescription(value.payload[0].description);
      }
    });
  }, []);

  const saveAction = () => {
    const data = {
      id: heroSectionList[0]?._id || "",
      image,
      title,
      description,
    };
    dispatch(UPDATE_HERO_SECTION_SLICE_ITEM(data));
  };

  return isLoading ? (
    <div className="w-100 p-5 d-flex flex-column align-items-center">
      <Spin />
      <div style={{ color: "grey" }}>Loading Data</div>
    </div>
  ) : (
    <div
      style={{
        boxShadow: " rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
        padding: "10px",
        borderRadius: "10px",
      }}
    >
      <h4>Hero Section</h4>
      <div className="d-flex flex-column gap-3">
        <div className="d-flex flex-column">
          <lable>Image</lable>
          <div style={{ height: "150px", margin: "15px" }}>
            <UploadComponent
              clearImage={clearImageAction}
              image={image}
              onChange={(value) => setImage(IMAGE_BASE_URL_HOME + value)}
            />
          </div>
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
      </div>
      <div className="text-center mt-3">
        <Button type="primary" onClick={saveAction}>
          Save
        </Button>
      </div>
    </div>
  );
}

export default HomeHeroSection;
