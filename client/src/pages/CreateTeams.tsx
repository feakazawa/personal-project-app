import React, { useState } from "react";
import { useTeam, type CreateTeam } from "../context/TeamContext";
import { ModalSuccess } from "../components/ModalSuccess";
import { Link } from "react-router";
import { IoMdAlert } from "react-icons/io";
import { BackToTeams } from "../components/BackToTeams";

export function CreateTeams() {
  const { createTeam } = useTeam();

  const initialTeam = {
    scheduleDate: "",
    name1: "",
    name2: "",
    building: "",
    roomType: "",
    unit: "",
    startTime: "",
    endTime: "",
    totalTime: "",
    notes: "",
  };

  const [newTeam, setNewTeam] = useState<CreateTeam>(initialTeam);

  const [showAlert, setShowAlert] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isFormInvalid =
    !newTeam.scheduleDate ||
    !newTeam.name1.trim() ||
    !newTeam.building ||
    !newTeam.roomType ||
    !newTeam.unit;

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    try {
      if (isFormInvalid) {
        setShowAlert(true);
        return;
      } else {
        await createTeam(newTeam);

        setShowSuccess(true);

        //clean form
        setNewTeam(initialTeam);
        return;
      }
    } catch (error) {
      throw new Error(`Error creating team: ${error}`);
    }
  };

  return (
    <div>
      <BackToTeams />

      <h1 className="text-center my-10 text-4xl font-bold text-zinc-700">
        New Cleaning Team
      </h1>

      <form
        onSubmit={handleSubmit}
        noValidate // desativa a validação nativa de formulário feita pelo navegador quando o usuário tenta enviar os dados
        className="max-w-1/2 mx-auto bg-white mb-10 p-10 rounded-2xl"
      >
        <div className="flex gap-4 items-center mt-8">
          <label htmlFor="createDate" className="font-semibold text-xl ">
            Date
            <span className="text-red-500">*</span>
          </label>
          <input
            id="createDate"
            type="date"
            value={newTeam.scheduleDate}
            onChange={(e) =>
              setNewTeam((prev) => ({
                ...prev,
                scheduleDate: e.target.value,
              }))
            }
            required
            className="bg-white p-3 w-60 text-lg border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
          />
        </div>

        <div className="flex gap-20 my-8">
          <fieldset>
            <legend className="fieldset-legend text-xl">
              Name <span className="text-red-500">*</span>
            </legend>
            <input
              type="text"
              value={newTeam.name1}
              onChange={(e) =>
                setNewTeam((prev) => ({
                  ...prev,
                  name1: e.target.value,
                }))
              }
              required
              className="bg-white p-3 w-80 text-lg border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
              placeholder="First person name"
            />
          </fieldset>

          <fieldset>
            <legend className="fieldset-legend text-xl">Name</legend>
            <input
              type="text"
              value={newTeam.name2}
              onChange={(e) =>
                setNewTeam((prev) => ({
                  ...prev,
                  name2: e.target.value,
                }))
              }
              className="bg-white p-3 w-80 text-lg border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
              placeholder="Second person name (optional)"
            />
          </fieldset>
        </div>

        <h2 className="font-bold text-2xl mt-15 mb-10 text-zinc-700">
          Unit to be clean
        </h2>

        <div className="flex justify-between">
          <fieldset>
            <legend className="fieldset-legend text-lg">
              Building <span className="text-red-500">*</span>
            </legend>
            <select
              value={newTeam.building}
              onChange={(e) =>
                setNewTeam((prev) => ({
                  ...prev,
                  building: e.target.value,
                }))
              }
              required
              className="bg-white p-3 w-60 h-14 border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
            >
              <option value="">Building...</option>
              <option value="Pender">Pender</option>
              <option value="Richards">Richards</option>
            </select>
          </fieldset>

          <fieldset>
            <legend className="fieldset-legend text-lg">
              Room type <span className="text-red-500">*</span>
            </legend>
            <select
              value={newTeam.roomType}
              onChange={(e) =>
                setNewTeam((prev) => ({
                  ...prev,
                  roomType: e.target.value,
                }))
              }
              required
              className="bg-white p-3 w-60 h-14 border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
            >
              <option value="">Type...</option>
              <option value="Shared Private">Shared Private</option>
              <option value="Shared Semi-Private">Shared Semi-Private</option>
              <option value="Suite">Suite</option>
              <option value="One Bedroom">One Bedroom</option>
              <option value="Two Bedroom">Two Bedroom</option>
              <option value="Riviera">Riviera</option>
            </select>
          </fieldset>

          <fieldset>
            <legend className="fieldset-legend text-lg">
              Unit <span className="text-red-500">*</span>
            </legend>
            <select
              value={newTeam.unit}
              onChange={(e) =>
                setNewTeam((prev) => ({
                  ...prev,
                  unit: e.target.value,
                }))
              }
              required
              className="bg-white p-3 w-60 h-14 border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
            >
              <option value="">Unit...</option>
              <option value="201-A">201-A</option>
              <option value="201-B">201-B</option>
              <option value="201-C">201-C</option>
              <option value="504">504</option>
              <option value="1002">1002</option>
              <option value="1104">1104</option>
            </select>
          </fieldset>
        </div>

        <div className="flex flex-col mt-10 ">
          <label htmlFor="notes" className="mb-5 font-semibold text-xl">
            Notes
          </label>
          <textarea
            name="notes"
            rows={3}
            cols={15}
            value={newTeam.notes ?? ""}
            onChange={(e) =>
              setNewTeam((prev) => ({
                ...prev,
                notes: e.target.value,
              }))
            }
            className="bg-white p-10 text-lg textarea textarea-primary w-full"
          ></textarea>
        </div>

        <div className="flex justify-end items-center gap-5 mt-15 mb-5">
          <ModalSuccess
            buttonName="Create team"
            title="Your team was created!"
            description="Your team was successfully saved."
            open={showSuccess}
            onClose={() => setShowSuccess(false)}
            buttonType="submit"
          />

          <Link to={"/teams"} className="btn  text-xl h-15 rounded-4xl w-35">
            Cancel
          </Link>
        </div>
      </form>

      {showAlert && (
        <dialog open className="modal">
          <div className="modal-box">
            <div className="flex items-center gap-2">
              <span className="text-5xl text-red-600">
                <IoMdAlert />
              </span>
              <h3 className="font-bold text-2xl text-red-600">Attention!</h3>
            </div>

            <p className="py-4 text-lg">
              Please fill in mandatory fields before submitting.
            </p>

            <div className="modal-action">
              <button
                type="button"
                className="btn"
                onClick={() => setShowAlert(false)}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
