const app = require('./index');

function testHealth() {
  const expected = "function";
  
  if (typeof app.get === expected) {
    console.log("Test passed ✅");
    process.exit(0);
  } else {
    console.log("Test failed ❌");
    process.exit(1);
  }
}

testHealth();