export const fetchVehicles = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const vehicles = JSON.parse(localStorage.getItem("fakeVehicles")) || [];
      resolve(vehicles);
    }, 500);
  });
};