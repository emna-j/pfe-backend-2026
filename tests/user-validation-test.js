import User from "../models/User.js";
import mongoose from "mongoose";

export const testSaveValidation = async () => {
  console.log("🧪 TEST 1: Testing automatic save() validation");

  try {
    const user1 = new User({});
    await user1.save();
    console.log("❌ FAIL: Should have thrown validation error");
  } catch (error) {
    console.log("✅ PASS: save() validation caught errors:", error.message);
  }

  try {
    const user2 = new User({
      email: "bademail",
      password: "123",
      role: "student",
    });
    await user2.save();
    console.log("❌ FAIL: Should have thrown email validation error");
  } catch (error) {
    console.log("✅ PASS: save() caught email validation:", error.message);
  }

  try {
    const user3 = new User({
      email: "test@school.com",
      password: "secure127773",
      role: "student",
    });
    await user3.save();
    console.log("✅ PASS: save() accepted valid data");
  } catch (error) {
    console.log("❌ FAIL: save() rejected valid data:", error.message);
  }
};
// TEST 2: Manual validate() Method
export const testManualValidate = async () => {
  console.log("\n🧪 TEST 2: Testing manual validate() method");

  const user = new User({
    email: "bademail",
    password: "123",
    role: "invalid_role",
  });

  user
    .validate()
    .then(() => {
      console.log("❌ FAIL: validate() should have rejected invalid data");
    })
    .catch((error) => {
      console.log("✅ PASS: validate() caught errors:", error.errors);
    });
};

export const testValidateSync = () => {
  console.log("\n🧪 TEST 3: Testing validateSync() method");

  const user = new User({
    email: "testSchool.com",
    password: "1",
    role: "student",
  });

  try {
    user.validateSync();
    console.log("❌ FAIL: validateSync() should have thrown error");
  } catch (error) {
    console.log("✅ PASS: validateSync() caught error:", error.errors);
  }
};
