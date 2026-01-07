import React, { useState } from "react";
import Swal from "sweetalert2";

function FeatureToggle() {
  const [isEnabled, setIsEnabled] = useState(false);

  const handleToggle = async () => {
    const result = await Swal.fire({
      title: isEnabled ? "Disable feature?" : "Enable feature?",
      text: isEnabled
        ? "This will turn off the feature."
        : "This feature may affect your account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: isEnabled ? "Disable" : "Enable",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      setIsEnabled((prev) => !prev);

      Swal.fire({
        icon: "success",
        title: "Updated",
        text: `Feature ${isEnabled ? "disabled" : "enabled"} successfully.`,
      });
    }
  };

  return (
    <div>
      <p>
        Feature status: <strong>{isEnabled ? "Enabled" : "Disabled"}</strong>
      </p>
      <button onClick={handleToggle}>
        {isEnabled ? "Disable Feature" : "Enable Feature"}
      </button>
    </div>
  );
}

export default FeatureToggle;
