import { useTeam } from "../context/TeamContext";
import { Link, useParams } from "react-router";
import { BackToTeams } from "../components/BackToTeams";
import { useEffect, useState } from "react";
import { IoMdAlert } from "react-icons/io";
import { ModalSuccess } from "../components/ModalSuccess";

export function EditTeams() {
  const { idTeam } = useParams();

  const { team, setTeam, getTeam, editTeam } = useTeam();

  const [loading, setLoading] = useState(true);
  const [showAlert, setShowAlert] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isFormInvalid =
    !team.scheduleDate ||
    !team.name1.trim() ||
    !team.building ||
    !team.roomType ||
    !team.unit;

  //get data from Postgres
  useEffect(() => {
    const loadTeam = async () => {
      if (!idTeam) return;

      try {
        setLoading(true);
        await getTeam(Number(idTeam));
      } catch (error) {
        console.error("Error loading team:", error);
      } finally {
        setLoading(false);
      }
    };

    loadTeam();
  }, [idTeam, getTeam]);

  //calculate total time
  useEffect(() => {
    if (!team.startTime || !team.endTime) {
      setTeam((prev) => ({
        ...prev,
        totalTime: "",
      }));
      return;
    }

    const convertToMin = (hour: string): number => {
      const [hours, minutes] = hour.split(":").map(Number);
      return hours * 60 + minutes;
    };

    const start = convertToMin(team.startTime);
    const end = convertToMin(team.endTime);

    const totalMinutes = end - start;

    if (totalMinutes < 0) {
      setTeam((prev) => ({
        ...prev,
        totalTime: "",
      }));
      return;
    }

    const hoursTotal = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
    const minutesTotal = String(totalMinutes % 60).padStart(2, "0");

    setTeam((prev) => ({
      ...prev,
      totalTime: `${hoursTotal}:${minutesTotal}`,
    }));
  }, [team.startTime, team.endTime]);

  if (loading) {
    return <p>Loading team...</p>;
  }

  const handleEdit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (isFormInvalid) {
      setShowAlert(true);
      return;
    }
    try {
      await editTeam(team);

      setShowSuccess(true);
    } catch (error) {
      throw new Error(`Error updating team: ${error}`);
    }
  };

  return (
    <div>
      <BackToTeams />

      <h1 className="text-center my-10 text-4xl font-bold text-zinc-700">
        Edit Cleaning Team
      </h1>

      <form
        onSubmit={handleEdit}
        noValidate
        className="max-w-1/2 mx-auto bg-white mb-10 p-10 rounded-2xl"
      >
        <fieldset className="flex gap-4 items-center mt-8">
          <label htmlFor="createDate" className="font-semibold text-xl ">
            Date
            <span className="text-red-500">*</span>
          </label>
          <input
            id="createDate"
            type="date"
            value={team.scheduleDate}
            onChange={(e) =>
              setTeam((prev) => ({
                ...prev,
                scheduleDate: e.target.value,
              }))
            }
            required
            className="bg-white p-3 w-60 text-lg border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
          />
        </fieldset>

        <div className="flex gap-20 my-8">
          <fieldset>
            <legend className="fieldset-legend text-xl">
              Name <span className="text-red-500">*</span>
            </legend>
            <input
              type="text"
              value={team.name1}
              onChange={(e) =>
                setTeam((prev) => ({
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
              value={team.name2}
              onChange={(e) =>
                setTeam((prev) => ({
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
              value={team.building}
              onChange={(e) =>
                setTeam((prev) => ({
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
              value={team.roomType}
              onChange={(e) =>
                setTeam((prev) => ({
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
              value={team.unit}
              onChange={(e) =>
                setTeam((prev) => ({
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

        <div className="flex justify-between mt-10">
          <fieldset>
            <legend className="fieldset-legend text-lg">Start time</legend>
            <input
              type="time"
              value={String(team.startTime)}
              onChange={(e) =>
                setTeam((prev) => ({
                  ...prev,
                  startTime: e.target.value,
                }))
              }
              className="bg-white p-3 w-60 h-14 border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
            />
          </fieldset>

          <fieldset>
            <legend className="fieldset-legend text-lg">End time</legend>
            <input
              type="time"
              value={String(team.endTime)}
              onChange={(e) =>
                setTeam((prev) => ({
                  ...prev,
                  endTime: e.target.value,
                }))
              }
              className="bg-white p-3 w-60 h-14 border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
            />
          </fieldset>

          <fieldset>
            <legend className="fieldset-legend text-lg">Total time</legend>
            <input
              type="text"
              value={team.totalTime ?? ""}
              readOnly
              className="bg-white p-3 w-60 h-14 border border-cyan-600 rounded-lg focus:outline-2 focus:outline-offset-2"
            />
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
            value={team.notes ?? ""}
            onChange={(e) =>
              setTeam((prev) => ({
                ...prev,
                notes: e.target.value,
              }))
            }
            className="bg-white p-10 text-lg textarea textarea-primary w-full"
          ></textarea>
        </div>

        <div className="flex justify-end items-center gap-5 mt-15 mb-5">
          <ModalSuccess
            buttonName="Update team"
            title={"Your team was updated!"}
            description="Your team was updated successfully"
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
