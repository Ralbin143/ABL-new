import { Input, Modal } from "antd";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateSingleTripAdditionalInfoSliceItem } from "../../store/SingleTrips/SingleTripSlice";
import { useParams } from "react-router-dom";

function UpdateTripAdditionalInfoContainer({ data }) {
  const params = useParams();
  const dispatch = useDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const closeAdditionalInfoModal = () => {
    setAdditionalInfo("");
    setIsModalOpen(false);
  };

  const openModal = () => {
    setAdditionalInfo("");
    setIsModalOpen(true);
  };

  const saveAction = () => {
    setIsSaving(true);

    const datas = {
      tripId: params?.id,
      tripItemId: data?._id,
      additionalInfo,
    };

    dispatch(updateSingleTripAdditionalInfoSliceItem(datas));

    setIsModalOpen(false);
    setIsSaving(false);
  };

  return (
    <div className="">
      <small>Additional Info</small>
      <div>{isSaving ? "Updating..." : data?.shortDescription}</div>

      <div className="d-flex">
        {!isSaving && (
          <div
            style={{
              border: "1px solid red",
              padding: "0 5px",
              textAlign: "center",
              borderRadius: "10px",
              color: "red",
              cursor: "pointer",
            }}
            onClick={openModal}
          >
            Update
          </div>
        )}
      </div>
      <Modal
        centered
        open={isModalOpen}
        title="Update additional info"
        onCancel={closeAdditionalInfoModal}
        okText="Update"
        onOk={saveAction}
      >
        <div>
          <small>Additional Info</small>
          <Input
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
}

export default UpdateTripAdditionalInfoContainer;
