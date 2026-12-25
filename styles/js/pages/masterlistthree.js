/* ==================================================================== */
/* Import Charadex
======================================================================= */
import { charadex } from '../charadex.js';


/* ==================================================================== */
/* Load
======================================================================= */
document.addEventListener("DOMContentLoaded", async () => {

  let dex = await charadex.initialize.page(
    null,
    charadex.page.masterlistthree,
    null, 
    async (listData) => {

      if (listData.type == 'profile') {

        console.log(listData.profileArray[0]);

        // Create the log dex
        if (charadex.tools.checkArray(listData.profileArray[0].masterlistthreelog)) {
          let logs = await charadex.initialize.page(
            listData.profileArray[0].masterlistthreelog,
            charadex.page.masterlistthree.relatedData['masterlistthree log']
          );
        }

        // Create the image gallery
        if (charadex.tools.checkArray(listData.profileArray[0].threegallery)) {
          let gallery = await charadex.initialize.page(
            listData.profileArray[0].threegallery,
            charadex.page.masterlistthree.relatedData['three gallery']
          );
        }

      }

    }
  );
  
  charadex.tools.loadPage('.softload', 500);
  
});