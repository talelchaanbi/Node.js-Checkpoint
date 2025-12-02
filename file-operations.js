const fs = require("fs/promises");
const path = require("path");

// Resolve absolute paths so the script runs reliably no matter the cwd.
const welcomePath = path.join(__dirname, "welcome.txt");
const helloPath = path.join(__dirname, "hello.txt");

async function runFileTasks() {
  try {
    // Task 1: create/overwrite welcome.txt with the expected message.
    await fs.writeFile(welcomePath, "Hello Node", "utf8");
    console.log(`Created ${welcomePath}`);

    // Task 2: read hello.txt and echo its content to the console.
    const data = await fs.readFile(helloPath, "utf8");
    console.log("Contents of hello.txt:\n" + data);
  } catch (error) {
    console.error("File operation failed:", error.message);
    process.exitCode = 1;
  }
}

runFileTasks();
