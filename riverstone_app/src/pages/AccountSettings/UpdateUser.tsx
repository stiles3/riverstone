import { Dispatch, useEffect, useState } from "react";
import FullModal from "../../components/Modal/FullModal";

import { AiOutlineClose } from "react-icons/ai";
import ButtonSmallSolid from "../../components/Buttons/ButtonSmallSolid";
import ButtonSmallText from "../../components/Buttons/ButtonSmallText";
import { useDispatch, useSelector } from "react-redux";
import * as Actions from "../../store/actions";
import { toast } from "react-toastify";
import BasicInputSolid from "../../components/Inputs/BasicInputSolid";
import uuid4 from "uuid4";
// @ts-ignore
import Avatar from "react-user-avatar";

const UpdateUser = ({ isOpen, setIsOpen }: any) => {
  var id = uuid4();
  const dispatch: Dispatch<any> = useDispatch();
  const user = useSelector((state: any) => state.auth.user);
  const profile = useSelector((state: any) => state.auth.profile);
  const loading = useSelector((state: any) => state.auth.loading);

  const [payload, setPayload] = useState<any>({
    fullname: "",
    email: "",
    phone: "",
    first_name: "",
    last_name: "",
    middle_name: "",
    zip: "",
    unit_no: "",
    city: "",
    state: "",
    address1: "",
    address2: "",
    work_phone: "",
    home_phone: "",
    mobile_phone: "",
    display_picture: null,
  });

  useEffect(() => {
    if (user && profile) {
      setPayload({
        fullname: user.fullname,
        email: user.email,
        phone: user.phone,
        first_name: profile.first_name,
        last_name: profile.last_name,
        middle_name: profile.middle_name,
        zip: profile.zip,
        unit_no: profile.unit_no,
        city: profile.city,
        state: profile.state,
        address1: profile.address1,
        address2: profile.address2,
        work_phone: profile.work_phone,
        home_phone: profile.home_phone,
        mobile_phone: profile.mobile_phone,
        display_picture: profile.display_picture,
      });
    }
  }, [user, profile]);
  function changeFileName(file: any, newName: any) {
    const fileExtension = file.name.split(".").pop();

    // Create a new File object with the same content and the updated name
    let x = new File([file], `${newName}.${fileExtension}`, {
      type: file.type,
    });

    console.log(x);

    return x;
  }
  const onSubmit = () => {
    let profilePayload = new FormData();
    profilePayload.append("first_name", payload.first_name);
    profilePayload.append("last_name", payload.last_name);
    profilePayload.append("middle_name", payload.middle_name);
    profilePayload.append("zip", payload.zip);
    profilePayload.append("unit_no", payload.unit_no);
    profilePayload.append("city", payload.city);
    profilePayload.append("state", payload.state);
    profilePayload.append("address1", payload.address1);
    profilePayload.append("address2", payload.address2);
    profilePayload.append("work_phone", payload.work_phone);
    profilePayload.append("home_phone", payload.home_phone);
    profilePayload.append("mobile_phone", payload.mobile_phone);
    if (payload.display_picture && payload.display_picture.type) {
      profilePayload.append(
        "display_picture",
        changeFileName(payload.display_picture, id)
      );
    }

    dispatch(
      Actions.updateUser(
        {
          fullname: payload.fullname,
          email: payload.email,
          phone: payload.phone,
        },
        () => {
          dispatch(
            Actions.updateUserProfile(
              profilePayload,
              () => {
                toast.success("Your profile has been updated", {
                  position: "top-right",
                  autoClose: 5000,
                  hideProgressBar: false,
                  closeOnClick: true,
                  pauseOnHover: true,
                  draggable: true,
                  progress: undefined,
                });
                setIsOpen(false);
              },
              (err: any) => {
                toast.warning(
                  err.non_field_errors
                    ? err.non_field_errors[0]
                    : "an error orccured while updating profile",
                  {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                  }
                );
              }
            )
          );
        },
        (err: any) => {
          toast.warning(
            err.non_field_errors
              ? err.non_field_errors[0]
              : "an error orccured while updating profile",
            {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
            }
          );
        }
      )
    );
  };

  return (
    <FullModal isOpen={isOpen}>
      <button
        className="absolute cursor-pointer top-0 right-0 mt-4 mr-4 text-red-600 hover:text-gray-700 focus:outline-none z-50"
        onClick={() => {
          console.log("ad");
          setIsOpen(false);
        }}
      >
        <AiOutlineClose size={24} />
      </button>
      <div className="relative flex flex-col items-center justify-center h-full">
        <div className="flex justify-end"></div>

        <form className="relative z-10  sm:5/6 md:w-4/5 lg:w-[600px] xl:w-[600px] bg-white rounded-md p-6 shadow-lg mt-8 sm:mt-0 ">
          <h2 className="text-lg font-bold mb-2">Update Profile</h2>
          <div className="overflow-y-auto overscroll-contain max-h-[468px] border-2 border-stone-800 rounded-xl p-3">
            <span>Personal Information</span>
            <div className="my-4 grid grid-cols-2 gap-4">
              <div>
                <Avatar
                  size="100"
                  name={user.fullname ? user.fullname : "N/A"}
                  src={profile?.display_picture}
                />
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  Upload file
                </label>
                <input
                  className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50  focus:outline-none  "
                  aria-describedby="file_input_help"
                  id="file_input"
                  onChange={(e: any) => {
                    setPayload({
                      ...payload,
                      display_picture: e.target.files[0],
                    });
                  }}
                  type="file"
                />
                <p
                  className="mt-1 text-sm text-gray-500 dark:text-gray-300"
                  id="file_input_help"
                >
                  SVG, PNG, JPG or GIF (MAX. 800x400px).
                </p>
              </div>
            </div>
            <div className="my-4 grid grid-cols-2 gap-4">
              <BasicInputSolid
                label="User name"
                value={payload.fullname}
                onChange={(e: any) => {
                  setPayload({ ...payload, fullname: e.target.value });
                }}
              />
              <BasicInputSolid
                label="First name"
                value={payload.first_name}
                onChange={(e: any) => {
                  setPayload({ ...payload, first_name: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Middle name"
                value={payload.middle_name}
                onChange={(e: any) => {
                  setPayload({ ...payload, middle_name: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Last name"
                value={payload.last_name}
                onChange={(e: any) => {
                  setPayload({ ...payload, last_name: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Email"
                value={payload.email}
                onChange={(e: any) => {
                  setPayload({ ...payload, email: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Mobile"
                value={payload.phone}
                onChange={(e: any) => {
                  setPayload({ ...payload, phone: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Home Phone"
                value={payload.home_phone}
                onChange={(e: any) => {
                  setPayload({ ...payload, home_phone: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Work Phone"
                value={payload.work_phone}
                onChange={(e: any) => {
                  setPayload({ ...payload, work_phone: e.target.value });
                }}
              />

              <div className="mb-6" />
            </div>
            <span>Address Information</span>
            <div className="my-4 grid grid-cols-2 gap-4">
              <div className="col-span-full">
                <BasicInputSolid
                  label="Address 1"
                  value={payload.address1}
                  onChange={(e: any) => {
                    setPayload({ ...payload, address1: e.target.value });
                  }}
                />
              </div>
              <div className="col-span-full">
                <BasicInputSolid
                  label="Address 2"
                  value={payload.address2}
                  onChange={(e: any) => {
                    setPayload({ ...payload, address2: e.target.value });
                  }}
                />
              </div>

              <BasicInputSolid
                label="Unit no"
                value={payload.unit_no}
                onChange={(e: any) => {
                  setPayload({ ...payload, unit_no: e.target.value });
                }}
              />
              <BasicInputSolid
                label="City"
                value={payload.city}
                onChange={(e: any) => {
                  setPayload({ ...payload, city: e.target.value });
                }}
              />
              <BasicInputSolid
                label="State"
                value={payload.state}
                onChange={(e: any) => {
                  setPayload({ ...payload, middle_name: e.target.value });
                }}
              />
              <BasicInputSolid
                label="Zip"
                value={payload.zip}
                onChange={(e: any) => {
                  setPayload({ ...payload, last_name: e.target.value });
                }}
              />

              <div className="mb-6" />
            </div>
          </div>
          <div className="flex flex-col mt-9">
            <ButtonSmallSolid
              name={loading ? "Loading..." : "Submit"}
              action={() => {
                onSubmit();
              }}
            />
            <div className="mb-3" />
            <ButtonSmallText
              name="Cancel"
              action={() => {
                setIsOpen(false);
              }}
            />
          </div>
        </form>
      </div>
    </FullModal>
  );
};
export default UpdateUser;
