//========================================================================
// uploading all property images on cloudinary  form PC
// fetching all urls from cloudinary 
// writing all urls on single url-json file
// single url-json file ready for propety seeder 

const { cloudinary } = require("../Backend/configuration/cloudinary");
const fs = require("fs").promises;
async function fetchAllUrls(){
  let resources = [];
  let nextCursor = undefined;
try {
    console.log("🔄 Fetching all uploaded images from Cloudinary...");
     // Fetch all images using pagination
    do {
      const result = await cloudinary.api.resources({
        type: "upload",
        max_results: 500,
        next_cursor: nextCursor,
      });

      resources = resources.concat(result.resources);
      nextCursor = result.next_cursor;
      console.log(`Fetched ${resources.length} images so far...`);
    } while (nextCursor);
      console.log(`✅ Total URLs fetched: ${resources.length}`);
    // Extract only the secure URLs
    const urls = resources.map((item) => item.secure_url);
    // Save a single JSON array (flattened) to file
    await fs.writeFile("cloudinary_urls.json", JSON.stringify(urls, null, 2));
    console.log(`✅ URLs saved to cloudinary_urls.json. Ready for seeder!`);
  } catch (err) {
    console.error("❌ Error fetching URLs:", err);
  }
}
// Run the function
fetchAllUrls();
