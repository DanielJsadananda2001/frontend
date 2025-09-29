import React from "react";

const ApplyPosition: React.FC = () => {
  const gradientStyle = "linear-gradient(90deg, #1C6F06 0%, #77FF00 100%)";
    const gradientSectionStyle = {
  background:
    "linear-gradient(90deg, #1C6F06 0%, #77FF00 100%)",
  borderTopLeftRadius: "50px",
  borderBottomRightRadius: "50px",
};
  return (
    <div className="w-full  relative ">

           <div className="w-full flex justify-center">
        <h2 className="text-white font-semibold mb-8 relative inline-block text-lg sm:text-xl md:text-2xl text-center p-4"
        style={gradientSectionStyle}
        >
          Apply for this position
         
        </h2>
      </div>
      <form className="max-w-7xl mx-auto bg-white p-6 rounded-md shadow-md">
        <div className="flex flex-wrap gap-6">
          {/* Full Name */}
          <div className="flex-1 min-w-[calc(50%-12px)] relative">
            <fieldset className="border-2" style={{ borderImage: `${gradientStyle} 1` }}>
              <legend className="text-xs text-gray-700 px-2 -top-3 left-2 absolute bg-white">
                Full Name
              </legend>
              <input type="text" name="fullName" className="w-full p-3 outline-none" />
            </fieldset>
          </div>

          {/* Email Id */}
          <div className="flex-1 min-w-[calc(50%-12px)] relative">
            <fieldset className="border-2" style={{ borderImage: `${gradientStyle} 1` }}>
              <legend className="text-xs text-gray-700 px-2 -top-3 left-2 absolute bg-white">
                Email Id
              </legend>
              <input type="email" name="email" className="w-full p-3 outline-none" />
            </fieldset>
          </div>

          {/* Ph.No */}
          <div className="flex-1 min-w-[calc(50%-12px)] relative">
            <fieldset className="border-2" style={{ borderImage: `${gradientStyle} 1` }}>
              <legend className="text-xs text-gray-700 px-2 -top-3 left-2 absolute bg-white">
                Ph.No
              </legend>
              <input type="tel" name="phone" className="w-full p-3 outline-none" />
            </fieldset>
          </div>

          {/* Cover Letter */}
          <div className="flex-1 min-w-[calc(50%-12px)] relative">
            <fieldset className="border-2" style={{ borderImage: `${gradientStyle} 1` }}>
              <legend className="text-xs text-gray-700 px-2 -top-3 left-2 absolute bg-white">
                Cover Letter
              </legend>
              <textarea
                name="coverLetter"
                rows={4}
                className="w-full p-3 outline-none resize-none"
              />
            </fieldset>
          </div>

          {/* Upload CV */}
          <div className="flex-1 min-w-[calc(50%-12px)] relative">
            <fieldset className="border-2" style={{ borderImage: `${gradientStyle} 1` }}>
              <legend className="text-xs text-gray-700 px-2 -top-3 left-2 absolute bg-white">
                Upload CV / Remove
              </legend>
              <input type="file" name="cv" className="w-full p-2 outline-none cursor-pointer" />
            </fieldset>
          </div>
        </div>

        {/* Submit Button */}
{/* Submit Button */}
<div className="mt-6 text-center">
  <p className="text-xs text-gray-600 mb-2">
    By using this form you agree with the storage & handling of your data by this website.
  </p>
  <button
    type="submit"
    className="px-6 py-3 text-white font-semibold rounded-md"
    style={{ background: gradientStyle }}
  >
    Submit
  </button>
</div>


      </form>
    </div>
  );
};

export default ApplyPosition;
