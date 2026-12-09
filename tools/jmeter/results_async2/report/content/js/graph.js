/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 6.0, "minX": 0.0, "maxY": 694.0, "series": [{"data": [[0.0, 6.0], [0.1, 7.0], [0.2, 8.0], [0.3, 10.0], [0.4, 11.0], [0.5, 12.0], [0.6, 13.0], [0.7, 14.0], [0.8, 16.0], [0.9, 16.0], [1.0, 17.0], [1.1, 17.0], [1.2, 18.0], [1.3, 19.0], [1.4, 20.0], [1.5, 20.0], [1.6, 21.0], [1.7, 22.0], [1.8, 23.0], [1.9, 24.0], [2.0, 25.0], [2.1, 26.0], [2.2, 27.0], [2.3, 28.0], [2.4, 30.0], [2.5, 31.0], [2.6, 32.0], [2.7, 33.0], [2.8, 33.0], [2.9, 33.0], [3.0, 34.0], [3.1, 34.0], [3.2, 34.0], [3.3, 35.0], [3.4, 35.0], [3.5, 36.0], [3.6, 37.0], [3.7, 37.0], [3.8, 37.0], [3.9, 38.0], [4.0, 38.0], [4.1, 38.0], [4.2, 39.0], [4.3, 40.0], [4.4, 40.0], [4.5, 41.0], [4.6, 41.0], [4.7, 43.0], [4.8, 43.0], [4.9, 45.0], [5.0, 46.0], [5.1, 46.0], [5.2, 47.0], [5.3, 48.0], [5.4, 49.0], [5.5, 49.0], [5.6, 50.0], [5.7, 50.0], [5.8, 51.0], [5.9, 52.0], [6.0, 52.0], [6.1, 53.0], [6.2, 53.0], [6.3, 54.0], [6.4, 55.0], [6.5, 56.0], [6.6, 56.0], [6.7, 57.0], [6.8, 57.0], [6.9, 58.0], [7.0, 58.0], [7.1, 58.0], [7.2, 59.0], [7.3, 59.0], [7.4, 60.0], [7.5, 60.0], [7.6, 61.0], [7.7, 61.0], [7.8, 62.0], [7.9, 63.0], [8.0, 64.0], [8.1, 65.0], [8.2, 65.0], [8.3, 67.0], [8.4, 68.0], [8.5, 68.0], [8.6, 68.0], [8.7, 69.0], [8.8, 69.0], [8.9, 69.0], [9.0, 70.0], [9.1, 70.0], [9.2, 70.0], [9.3, 70.0], [9.4, 70.0], [9.5, 70.0], [9.6, 71.0], [9.7, 71.0], [9.8, 71.0], [9.9, 72.0], [10.0, 72.0], [10.1, 73.0], [10.2, 73.0], [10.3, 74.0], [10.4, 74.0], [10.5, 74.0], [10.6, 75.0], [10.7, 75.0], [10.8, 75.0], [10.9, 75.0], [11.0, 76.0], [11.1, 76.0], [11.2, 77.0], [11.3, 77.0], [11.4, 78.0], [11.5, 78.0], [11.6, 78.0], [11.7, 79.0], [11.8, 79.0], [11.9, 79.0], [12.0, 80.0], [12.1, 81.0], [12.2, 82.0], [12.3, 82.0], [12.4, 83.0], [12.5, 83.0], [12.6, 83.0], [12.7, 84.0], [12.8, 84.0], [12.9, 85.0], [13.0, 85.0], [13.1, 86.0], [13.2, 86.0], [13.3, 87.0], [13.4, 87.0], [13.5, 88.0], [13.6, 88.0], [13.7, 89.0], [13.8, 89.0], [13.9, 89.0], [14.0, 89.0], [14.1, 90.0], [14.2, 90.0], [14.3, 91.0], [14.4, 91.0], [14.5, 92.0], [14.6, 93.0], [14.7, 94.0], [14.8, 95.0], [14.9, 95.0], [15.0, 95.0], [15.1, 95.0], [15.2, 96.0], [15.3, 96.0], [15.4, 96.0], [15.5, 96.0], [15.6, 97.0], [15.7, 97.0], [15.8, 98.0], [15.9, 99.0], [16.0, 100.0], [16.1, 102.0], [16.2, 102.0], [16.3, 103.0], [16.4, 104.0], [16.5, 104.0], [16.6, 105.0], [16.7, 105.0], [16.8, 105.0], [16.9, 106.0], [17.0, 106.0], [17.1, 107.0], [17.2, 108.0], [17.3, 108.0], [17.4, 109.0], [17.5, 109.0], [17.6, 109.0], [17.7, 110.0], [17.8, 111.0], [17.9, 111.0], [18.0, 112.0], [18.1, 112.0], [18.2, 113.0], [18.3, 114.0], [18.4, 114.0], [18.5, 114.0], [18.6, 115.0], [18.7, 115.0], [18.8, 115.0], [18.9, 115.0], [19.0, 116.0], [19.1, 116.0], [19.2, 116.0], [19.3, 116.0], [19.4, 117.0], [19.5, 117.0], [19.6, 118.0], [19.7, 119.0], [19.8, 119.0], [19.9, 120.0], [20.0, 120.0], [20.1, 121.0], [20.2, 123.0], [20.3, 123.0], [20.4, 124.0], [20.5, 125.0], [20.6, 125.0], [20.7, 125.0], [20.8, 126.0], [20.9, 126.0], [21.0, 126.0], [21.1, 127.0], [21.2, 128.0], [21.3, 131.0], [21.4, 132.0], [21.5, 134.0], [21.6, 135.0], [21.7, 136.0], [21.8, 136.0], [21.9, 136.0], [22.0, 137.0], [22.1, 137.0], [22.2, 138.0], [22.3, 139.0], [22.4, 139.0], [22.5, 140.0], [22.6, 140.0], [22.7, 140.0], [22.8, 142.0], [22.9, 142.0], [23.0, 143.0], [23.1, 144.0], [23.2, 144.0], [23.3, 145.0], [23.4, 145.0], [23.5, 146.0], [23.6, 146.0], [23.7, 146.0], [23.8, 147.0], [23.9, 147.0], [24.0, 147.0], [24.1, 148.0], [24.2, 149.0], [24.3, 149.0], [24.4, 149.0], [24.5, 150.0], [24.6, 150.0], [24.7, 150.0], [24.8, 150.0], [24.9, 151.0], [25.0, 151.0], [25.1, 151.0], [25.2, 153.0], [25.3, 153.0], [25.4, 154.0], [25.5, 154.0], [25.6, 154.0], [25.7, 155.0], [25.8, 155.0], [25.9, 156.0], [26.0, 156.0], [26.1, 156.0], [26.2, 157.0], [26.3, 157.0], [26.4, 157.0], [26.5, 158.0], [26.6, 158.0], [26.7, 159.0], [26.8, 159.0], [26.9, 160.0], [27.0, 160.0], [27.1, 161.0], [27.2, 162.0], [27.3, 162.0], [27.4, 162.0], [27.5, 163.0], [27.6, 163.0], [27.7, 163.0], [27.8, 163.0], [27.9, 164.0], [28.0, 165.0], [28.1, 165.0], [28.2, 165.0], [28.3, 166.0], [28.4, 166.0], [28.5, 167.0], [28.6, 167.0], [28.7, 167.0], [28.8, 167.0], [28.9, 168.0], [29.0, 168.0], [29.1, 169.0], [29.2, 169.0], [29.3, 169.0], [29.4, 170.0], [29.5, 170.0], [29.6, 170.0], [29.7, 171.0], [29.8, 171.0], [29.9, 171.0], [30.0, 172.0], [30.1, 172.0], [30.2, 173.0], [30.3, 173.0], [30.4, 174.0], [30.5, 174.0], [30.6, 174.0], [30.7, 175.0], [30.8, 175.0], [30.9, 176.0], [31.0, 176.0], [31.1, 177.0], [31.2, 177.0], [31.3, 178.0], [31.4, 178.0], [31.5, 178.0], [31.6, 179.0], [31.7, 179.0], [31.8, 179.0], [31.9, 179.0], [32.0, 180.0], [32.1, 180.0], [32.2, 180.0], [32.3, 180.0], [32.4, 181.0], [32.5, 181.0], [32.6, 181.0], [32.7, 181.0], [32.8, 181.0], [32.9, 182.0], [33.0, 182.0], [33.1, 182.0], [33.2, 182.0], [33.3, 182.0], [33.4, 182.0], [33.5, 183.0], [33.6, 183.0], [33.7, 183.0], [33.8, 183.0], [33.9, 183.0], [34.0, 184.0], [34.1, 184.0], [34.2, 184.0], [34.3, 184.0], [34.4, 184.0], [34.5, 184.0], [34.6, 184.0], [34.7, 184.0], [34.8, 185.0], [34.9, 185.0], [35.0, 185.0], [35.1, 185.0], [35.2, 185.0], [35.3, 185.0], [35.4, 186.0], [35.5, 186.0], [35.6, 186.0], [35.7, 186.0], [35.8, 187.0], [35.9, 187.0], [36.0, 187.0], [36.1, 188.0], [36.2, 188.0], [36.3, 188.0], [36.4, 189.0], [36.5, 189.0], [36.6, 190.0], [36.7, 190.0], [36.8, 191.0], [36.9, 192.0], [37.0, 192.0], [37.1, 192.0], [37.2, 193.0], [37.3, 193.0], [37.4, 194.0], [37.5, 194.0], [37.6, 195.0], [37.7, 196.0], [37.8, 196.0], [37.9, 196.0], [38.0, 197.0], [38.1, 197.0], [38.2, 198.0], [38.3, 199.0], [38.4, 200.0], [38.5, 200.0], [38.6, 201.0], [38.7, 202.0], [38.8, 202.0], [38.9, 203.0], [39.0, 206.0], [39.1, 207.0], [39.2, 208.0], [39.3, 209.0], [39.4, 210.0], [39.5, 212.0], [39.6, 212.0], [39.7, 214.0], [39.8, 214.0], [39.9, 214.0], [40.0, 215.0], [40.1, 215.0], [40.2, 215.0], [40.3, 216.0], [40.4, 216.0], [40.5, 216.0], [40.6, 217.0], [40.7, 217.0], [40.8, 217.0], [40.9, 218.0], [41.0, 218.0], [41.1, 218.0], [41.2, 219.0], [41.3, 219.0], [41.4, 219.0], [41.5, 220.0], [41.6, 220.0], [41.7, 221.0], [41.8, 221.0], [41.9, 222.0], [42.0, 222.0], [42.1, 223.0], [42.2, 224.0], [42.3, 224.0], [42.4, 225.0], [42.5, 225.0], [42.6, 225.0], [42.7, 226.0], [42.8, 226.0], [42.9, 226.0], [43.0, 226.0], [43.1, 227.0], [43.2, 227.0], [43.3, 227.0], [43.4, 227.0], [43.5, 227.0], [43.6, 228.0], [43.7, 228.0], [43.8, 228.0], [43.9, 229.0], [44.0, 229.0], [44.1, 230.0], [44.2, 230.0], [44.3, 232.0], [44.4, 233.0], [44.5, 233.0], [44.6, 234.0], [44.7, 234.0], [44.8, 234.0], [44.9, 235.0], [45.0, 235.0], [45.1, 237.0], [45.2, 237.0], [45.3, 238.0], [45.4, 239.0], [45.5, 240.0], [45.6, 241.0], [45.7, 242.0], [45.8, 243.0], [45.9, 243.0], [46.0, 244.0], [46.1, 244.0], [46.2, 244.0], [46.3, 245.0], [46.4, 246.0], [46.5, 247.0], [46.6, 248.0], [46.7, 248.0], [46.8, 249.0], [46.9, 249.0], [47.0, 250.0], [47.1, 250.0], [47.2, 251.0], [47.3, 252.0], [47.4, 253.0], [47.5, 253.0], [47.6, 253.0], [47.7, 254.0], [47.8, 254.0], [47.9, 255.0], [48.0, 255.0], [48.1, 256.0], [48.2, 257.0], [48.3, 258.0], [48.4, 258.0], [48.5, 258.0], [48.6, 259.0], [48.7, 259.0], [48.8, 260.0], [48.9, 261.0], [49.0, 261.0], [49.1, 262.0], [49.2, 262.0], [49.3, 262.0], [49.4, 262.0], [49.5, 263.0], [49.6, 263.0], [49.7, 263.0], [49.8, 264.0], [49.9, 264.0], [50.0, 264.0], [50.1, 266.0], [50.2, 267.0], [50.3, 267.0], [50.4, 268.0], [50.5, 269.0], [50.6, 270.0], [50.7, 271.0], [50.8, 272.0], [50.9, 273.0], [51.0, 273.0], [51.1, 274.0], [51.2, 275.0], [51.3, 276.0], [51.4, 276.0], [51.5, 277.0], [51.6, 278.0], [51.7, 278.0], [51.8, 279.0], [51.9, 279.0], [52.0, 280.0], [52.1, 280.0], [52.2, 280.0], [52.3, 281.0], [52.4, 281.0], [52.5, 281.0], [52.6, 281.0], [52.7, 281.0], [52.8, 282.0], [52.9, 282.0], [53.0, 282.0], [53.1, 283.0], [53.2, 283.0], [53.3, 285.0], [53.4, 285.0], [53.5, 286.0], [53.6, 286.0], [53.7, 287.0], [53.8, 288.0], [53.9, 290.0], [54.0, 290.0], [54.1, 292.0], [54.2, 292.0], [54.3, 293.0], [54.4, 294.0], [54.5, 295.0], [54.6, 295.0], [54.7, 296.0], [54.8, 296.0], [54.9, 297.0], [55.0, 297.0], [55.1, 297.0], [55.2, 297.0], [55.3, 297.0], [55.4, 297.0], [55.5, 298.0], [55.6, 298.0], [55.7, 298.0], [55.8, 298.0], [55.9, 298.0], [56.0, 298.0], [56.1, 298.0], [56.2, 299.0], [56.3, 299.0], [56.4, 299.0], [56.5, 299.0], [56.6, 300.0], [56.7, 300.0], [56.8, 301.0], [56.9, 302.0], [57.0, 303.0], [57.1, 304.0], [57.2, 304.0], [57.3, 304.0], [57.4, 305.0], [57.5, 305.0], [57.6, 306.0], [57.7, 306.0], [57.8, 307.0], [57.9, 307.0], [58.0, 307.0], [58.1, 308.0], [58.2, 309.0], [58.3, 309.0], [58.4, 310.0], [58.5, 310.0], [58.6, 311.0], [58.7, 311.0], [58.8, 312.0], [58.9, 312.0], [59.0, 313.0], [59.1, 313.0], [59.2, 314.0], [59.3, 314.0], [59.4, 315.0], [59.5, 316.0], [59.6, 316.0], [59.7, 316.0], [59.8, 317.0], [59.9, 317.0], [60.0, 317.0], [60.1, 317.0], [60.2, 318.0], [60.3, 318.0], [60.4, 318.0], [60.5, 319.0], [60.6, 319.0], [60.7, 319.0], [60.8, 320.0], [60.9, 320.0], [61.0, 320.0], [61.1, 320.0], [61.2, 320.0], [61.3, 321.0], [61.4, 321.0], [61.5, 321.0], [61.6, 321.0], [61.7, 321.0], [61.8, 322.0], [61.9, 322.0], [62.0, 322.0], [62.1, 323.0], [62.2, 323.0], [62.3, 324.0], [62.4, 324.0], [62.5, 325.0], [62.6, 325.0], [62.7, 326.0], [62.8, 326.0], [62.9, 327.0], [63.0, 327.0], [63.1, 328.0], [63.2, 328.0], [63.3, 328.0], [63.4, 329.0], [63.5, 329.0], [63.6, 329.0], [63.7, 330.0], [63.8, 330.0], [63.9, 330.0], [64.0, 330.0], [64.1, 331.0], [64.2, 331.0], [64.3, 331.0], [64.4, 331.0], [64.5, 331.0], [64.6, 331.0], [64.7, 331.0], [64.8, 332.0], [64.9, 332.0], [65.0, 332.0], [65.1, 332.0], [65.2, 333.0], [65.3, 333.0], [65.4, 333.0], [65.5, 334.0], [65.6, 334.0], [65.7, 335.0], [65.8, 335.0], [65.9, 336.0], [66.0, 337.0], [66.1, 338.0], [66.2, 339.0], [66.3, 340.0], [66.4, 341.0], [66.5, 342.0], [66.6, 343.0], [66.7, 343.0], [66.8, 344.0], [66.9, 345.0], [67.0, 347.0], [67.1, 347.0], [67.2, 347.0], [67.3, 348.0], [67.4, 349.0], [67.5, 349.0], [67.6, 350.0], [67.7, 350.0], [67.8, 351.0], [67.9, 352.0], [68.0, 354.0], [68.1, 354.0], [68.2, 355.0], [68.3, 356.0], [68.4, 356.0], [68.5, 357.0], [68.6, 358.0], [68.7, 359.0], [68.8, 360.0], [68.9, 361.0], [69.0, 363.0], [69.1, 364.0], [69.2, 365.0], [69.3, 365.0], [69.4, 366.0], [69.5, 367.0], [69.6, 367.0], [69.7, 368.0], [69.8, 369.0], [69.9, 369.0], [70.0, 369.0], [70.1, 370.0], [70.2, 370.0], [70.3, 372.0], [70.4, 372.0], [70.5, 373.0], [70.6, 373.0], [70.7, 375.0], [70.8, 376.0], [70.9, 376.0], [71.0, 377.0], [71.1, 378.0], [71.2, 378.0], [71.3, 380.0], [71.4, 380.0], [71.5, 380.0], [71.6, 381.0], [71.7, 381.0], [71.8, 381.0], [71.9, 382.0], [72.0, 382.0], [72.1, 382.0], [72.2, 383.0], [72.3, 384.0], [72.4, 385.0], [72.5, 385.0], [72.6, 385.0], [72.7, 386.0], [72.8, 387.0], [72.9, 387.0], [73.0, 388.0], [73.1, 388.0], [73.2, 389.0], [73.3, 389.0], [73.4, 389.0], [73.5, 390.0], [73.6, 390.0], [73.7, 391.0], [73.8, 391.0], [73.9, 392.0], [74.0, 392.0], [74.1, 392.0], [74.2, 393.0], [74.3, 394.0], [74.4, 394.0], [74.5, 395.0], [74.6, 396.0], [74.7, 397.0], [74.8, 398.0], [74.9, 399.0], [75.0, 400.0], [75.1, 400.0], [75.2, 401.0], [75.3, 401.0], [75.4, 402.0], [75.5, 402.0], [75.6, 403.0], [75.7, 404.0], [75.8, 404.0], [75.9, 405.0], [76.0, 405.0], [76.1, 406.0], [76.2, 407.0], [76.3, 407.0], [76.4, 408.0], [76.5, 409.0], [76.6, 411.0], [76.7, 412.0], [76.8, 413.0], [76.9, 414.0], [77.0, 417.0], [77.1, 418.0], [77.2, 419.0], [77.3, 419.0], [77.4, 420.0], [77.5, 421.0], [77.6, 421.0], [77.7, 422.0], [77.8, 422.0], [77.9, 423.0], [78.0, 424.0], [78.1, 424.0], [78.2, 424.0], [78.3, 425.0], [78.4, 425.0], [78.5, 425.0], [78.6, 426.0], [78.7, 426.0], [78.8, 426.0], [78.9, 426.0], [79.0, 427.0], [79.1, 427.0], [79.2, 427.0], [79.3, 427.0], [79.4, 427.0], [79.5, 428.0], [79.6, 428.0], [79.7, 429.0], [79.8, 429.0], [79.9, 430.0], [80.0, 430.0], [80.1, 431.0], [80.2, 432.0], [80.3, 433.0], [80.4, 434.0], [80.5, 435.0], [80.6, 435.0], [80.7, 436.0], [80.8, 437.0], [80.9, 437.0], [81.0, 437.0], [81.1, 437.0], [81.2, 438.0], [81.3, 438.0], [81.4, 438.0], [81.5, 438.0], [81.6, 439.0], [81.7, 439.0], [81.8, 440.0], [81.9, 440.0], [82.0, 440.0], [82.1, 440.0], [82.2, 441.0], [82.3, 441.0], [82.4, 441.0], [82.5, 441.0], [82.6, 442.0], [82.7, 444.0], [82.8, 445.0], [82.9, 446.0], [83.0, 447.0], [83.1, 448.0], [83.2, 448.0], [83.3, 449.0], [83.4, 449.0], [83.5, 451.0], [83.6, 452.0], [83.7, 453.0], [83.8, 453.0], [83.9, 454.0], [84.0, 454.0], [84.1, 455.0], [84.2, 457.0], [84.3, 457.0], [84.4, 457.0], [84.5, 458.0], [84.6, 459.0], [84.7, 460.0], [84.8, 462.0], [84.9, 464.0], [85.0, 465.0], [85.1, 466.0], [85.2, 466.0], [85.3, 466.0], [85.4, 467.0], [85.5, 468.0], [85.6, 470.0], [85.7, 471.0], [85.8, 471.0], [85.9, 472.0], [86.0, 472.0], [86.1, 473.0], [86.2, 474.0], [86.3, 474.0], [86.4, 475.0], [86.5, 475.0], [86.6, 475.0], [86.7, 476.0], [86.8, 476.0], [86.9, 477.0], [87.0, 477.0], [87.1, 477.0], [87.2, 478.0], [87.3, 478.0], [87.4, 479.0], [87.5, 479.0], [87.6, 479.0], [87.7, 479.0], [87.8, 480.0], [87.9, 480.0], [88.0, 481.0], [88.1, 481.0], [88.2, 481.0], [88.3, 482.0], [88.4, 482.0], [88.5, 482.0], [88.6, 483.0], [88.7, 484.0], [88.8, 485.0], [88.9, 485.0], [89.0, 486.0], [89.1, 487.0], [89.2, 488.0], [89.3, 489.0], [89.4, 489.0], [89.5, 490.0], [89.6, 491.0], [89.7, 491.0], [89.8, 491.0], [89.9, 492.0], [90.0, 492.0], [90.1, 493.0], [90.2, 494.0], [90.3, 494.0], [90.4, 495.0], [90.5, 495.0], [90.6, 496.0], [90.7, 497.0], [90.8, 497.0], [90.9, 498.0], [91.0, 498.0], [91.1, 499.0], [91.2, 500.0], [91.3, 502.0], [91.4, 503.0], [91.5, 505.0], [91.6, 506.0], [91.7, 507.0], [91.8, 510.0], [91.9, 511.0], [92.0, 515.0], [92.1, 515.0], [92.2, 516.0], [92.3, 516.0], [92.4, 517.0], [92.5, 519.0], [92.6, 519.0], [92.7, 520.0], [92.8, 522.0], [92.9, 522.0], [93.0, 524.0], [93.1, 526.0], [93.2, 528.0], [93.3, 529.0], [93.4, 529.0], [93.5, 531.0], [93.6, 534.0], [93.7, 539.0], [93.8, 539.0], [93.9, 540.0], [94.0, 540.0], [94.1, 540.0], [94.2, 540.0], [94.3, 541.0], [94.4, 542.0], [94.5, 542.0], [94.6, 544.0], [94.7, 544.0], [94.8, 544.0], [94.9, 545.0], [95.0, 545.0], [95.1, 546.0], [95.2, 547.0], [95.3, 551.0], [95.4, 551.0], [95.5, 552.0], [95.6, 553.0], [95.7, 554.0], [95.8, 559.0], [95.9, 561.0], [96.0, 571.0], [96.1, 579.0], [96.2, 581.0], [96.3, 582.0], [96.4, 583.0], [96.5, 584.0], [96.6, 584.0], [96.7, 585.0], [96.8, 585.0], [96.9, 586.0], [97.0, 588.0], [97.1, 589.0], [97.2, 589.0], [97.3, 590.0], [97.4, 590.0], [97.5, 590.0], [97.6, 590.0], [97.7, 591.0], [97.8, 591.0], [97.9, 592.0], [98.0, 592.0], [98.1, 593.0], [98.2, 595.0], [98.3, 604.0], [98.4, 610.0], [98.5, 611.0], [98.6, 620.0], [98.7, 623.0], [98.8, 624.0], [98.9, 625.0], [99.0, 627.0], [99.1, 627.0], [99.2, 628.0], [99.3, 629.0], [99.4, 632.0], [99.5, 635.0], [99.6, 640.0], [99.7, 655.0], [99.8, 672.0], [99.9, 677.0]], "isOverall": false, "label": "seckill", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 85.0, "minX": 0.0, "maxY": 1121.0, "series": [{"data": [[0.0, 795.0], [300.0, 922.0], [600.0, 85.0], [100.0, 1121.0], [200.0, 910.0], [400.0, 812.0], [500.0, 355.0]], "isOverall": false, "label": "seckill", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 600.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 436.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 4564.0, "series": [{"data": [[0.0, 4564.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 436.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 174.31719999999996, "minX": 1.796016E12, "maxY": 174.31719999999996, "series": [{"data": [[1.796016E12, 174.31719999999996]], "isOverall": false, "label": "SeckillUsers", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796016E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 6.0, "minX": 1.0, "maxY": 466.0, "series": [{"data": [[2.0, 7.0], [3.0, 6.0], [4.0, 10.0], [5.0, 13.0], [6.0, 10.0], [7.0, 23.0], [8.0, 19.333333333333332], [9.0, 11.0], [10.0, 31.0], [11.0, 21.0], [12.0, 12.5], [13.0, 8.0], [14.0, 49.6], [15.0, 40.0], [16.0, 35.5], [17.0, 31.0], [18.0, 28.5], [19.0, 24.5], [20.0, 18.0], [21.0, 12.0], [22.0, 96.0], [23.0, 70.0], [24.0, 61.75], [25.0, 35.714285714285715], [26.0, 18.0], [27.0, 126.0], [28.0, 126.5], [29.0, 127.0], [30.0, 96.71428571428572], [31.0, 85.0], [33.0, 83.5], [32.0, 85.0], [35.0, 47.5], [34.0, 72.33333333333333], [37.0, 52.0], [36.0, 50.5], [39.0, 52.0], [38.0, 38.0], [41.0, 16.0], [40.0, 34.5], [43.0, 20.0], [42.0, 18.0], [45.0, 189.0], [44.0, 105.0], [47.0, 193.0], [46.0, 191.0], [49.0, 92.0], [48.0, 193.5], [51.0, 99.5], [50.0, 95.33333333333333], [53.0, 94.66666666666666], [52.0, 99.0], [55.0, 60.25], [54.0, 105.0], [57.0, 35.0], [56.0, 36.0], [59.0, 182.0], [58.0, 165.75], [61.0, 183.0], [60.0, 181.0], [62.0, 277.88], [63.0, 217.8], [64.0, 180.83333333333334], [65.0, 130.0909090909091], [66.0, 226.33333333333334], [67.0, 77.5], [68.0, 241.20000000000002], [69.0, 289.3333333333333], [70.0, 128.2], [71.0, 249.0], [72.0, 249.125], [73.0, 265.6], [74.0, 169.44444444444446], [75.0, 142.2], [76.0, 105.44444444444444], [77.0, 104.4], [78.0, 114.66666666666666], [79.0, 132.6], [80.0, 163.2], [81.0, 115.12500000000001], [82.0, 109.06666666666666], [83.0, 169.16666666666666], [84.0, 148.57142857142858], [85.0, 243.83333333333334], [86.0, 229.33333333333334], [87.0, 242.1], [88.0, 245.99999999999997], [89.0, 254.85714285714286], [90.0, 220.14285714285714], [91.0, 49.5], [92.0, 57.75], [93.0, 81.33333333333334], [94.0, 138.8], [95.0, 205.22222222222223], [96.0, 165.8], [97.0, 119.42857142857142], [98.0, 135.22222222222226], [99.0, 151.16666666666669], [100.0, 140.33333333333331], [101.0, 184.42857142857142], [102.0, 169.2222222222222], [103.0, 153.5], [104.0, 164.44444444444443], [105.0, 207.4], [106.0, 257.57142857142856], [107.0, 225.53333333333333], [108.0, 295.8888888888889], [109.0, 180.4], [110.0, 169.55555555555557], [111.0, 199.72727272727272], [112.0, 175.74999999999997], [113.0, 164.2], [114.0, 181.41666666666669], [115.0, 210.0909090909091], [116.0, 82.60000000000001], [117.0, 108.85714285714286], [118.0, 109.72727272727272], [119.0, 157.05263157894737], [120.0, 185.83333333333331], [121.0, 176.46153846153845], [122.0, 208.33333333333334], [123.0, 190.92307692307693], [124.0, 203.99999999999997], [125.0, 284.49999999999994], [126.0, 311.0], [127.0, 322.12499999999994], [128.0, 342.4], [129.0, 352.8571428571429], [130.0, 334.07692307692304], [131.0, 366.1666666666667], [132.0, 357.91666666666663], [133.0, 104.20833333333331], [134.0, 98.77777777777777], [135.0, 145.7142857142857], [136.0, 162.5909090909091], [137.0, 99.83333333333333], [138.0, 155.17647058823533], [139.0, 162.5], [140.0, 213.71428571428572], [141.0, 247.0], [142.0, 292.22222222222223], [143.0, 273.54545454545456], [144.0, 300.6666666666667], [145.0, 321.14285714285717], [146.0, 284.75], [147.0, 153.5], [148.0, 172.5], [149.0, 214.5384615384615], [150.0, 275.30769230769226], [151.0, 311.1944444444444], [152.0, 208.05000000000004], [153.0, 225.1282051282051], [154.0, 379.3333333333333], [155.0, 329.67857142857144], [156.0, 409.5714285714286], [157.0, 221.15384615384613], [158.0, 229.66666666666666], [159.0, 122.33333333333333], [160.0, 130.11111111111111], [161.0, 96.62500000000001], [162.0, 132.16666666666666], [163.0, 141.6], [164.0, 331.3571428571428], [165.0, 397.3823529411765], [166.0, 45.0], [167.0, 131.57142857142858], [168.0, 96.0], [169.0, 316.96363636363634], [170.0, 258.0909090909091], [171.0, 176.07142857142856], [172.0, 225.28571428571428], [173.0, 181.75], [174.0, 214.85714285714286], [175.0, 208.58823529411765], [176.0, 377.70588235294116], [177.0, 389.2142857142857], [178.0, 384.3823529411765], [180.0, 291.2413793103448], [181.0, 410.9444444444444], [182.0, 236.5], [183.0, 189.6578947368421], [179.0, 292.375], [184.0, 414.00000000000006], [185.0, 395.3529411764706], [186.0, 466.0], [187.0, 361.6363636363636], [188.0, 218.6976744186047], [189.0, 427.3333333333334], [190.0, 382.8181818181818], [191.0, 351.06666666666666], [192.0, 360.40740740740745], [193.0, 73.33333333333334], [194.0, 222.14666666666662], [195.0, 64.0], [196.0, 319.52808988764036], [197.0, 170.7073170731707], [198.0, 293.28301886792445], [199.0, 309.07407407407413], [200.0, 311.4546752319763], [1.0, 7.0]], "isOverall": false, "label": "seckill", "isController": false}, {"data": [[174.31719999999996, 276.7360000000001]], "isOverall": false, "label": "seckill-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 200.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 18250.0, "minX": 1.796016E12, "maxY": 22833.333333333332, "series": [{"data": [[1.796016E12, 18250.0]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.796016E12, 22833.333333333332]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796016E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 276.7360000000001, "minX": 1.796016E12, "maxY": 276.7360000000001, "series": [{"data": [[1.796016E12, 276.7360000000001]], "isOverall": false, "label": "seckill", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796016E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 276.70219999999955, "minX": 1.796016E12, "maxY": 276.70219999999955, "series": [{"data": [[1.796016E12, 276.70219999999955]], "isOverall": false, "label": "seckill", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796016E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.3204, "minX": 1.796016E12, "maxY": 0.3204, "series": [{"data": [[1.796016E12, 0.3204]], "isOverall": false, "label": "seckill", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796016E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 6.0, "minX": 1.796016E12, "maxY": 694.0, "series": [{"data": [[1.796016E12, 694.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.796016E12, 492.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.796016E12, 626.9899999999998]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.796016E12, 545.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.796016E12, 6.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.796016E12, 264.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796016E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 173.0, "minX": 474.0, "maxY": 324.0, "series": [{"data": [[551.0, 318.0], [630.0, 324.0], [666.0, 294.5], [657.0, 173.0], [689.0, 316.0], [703.0, 297.0], [474.0, 195.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 703.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 173.0, "minX": 474.0, "maxY": 324.0, "series": [{"data": [[551.0, 318.0], [630.0, 324.0], [666.0, 294.5], [657.0, 173.0], [689.0, 316.0], [703.0, 297.0], [474.0, 195.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 703.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 83.33333333333333, "minX": 1.796016E12, "maxY": 83.33333333333333, "series": [{"data": [[1.796016E12, 83.33333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796016E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 83.33333333333333, "minX": 1.796016E12, "maxY": 83.33333333333333, "series": [{"data": [[1.796016E12, 83.33333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796016E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 83.33333333333333, "minX": 1.796016E12, "maxY": 83.33333333333333, "series": [{"data": [[1.796016E12, 83.33333333333333]], "isOverall": false, "label": "seckill-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796016E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 83.33333333333333, "minX": 1.796016E12, "maxY": 83.33333333333333, "series": [{"data": [[1.796016E12, 83.33333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796016E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

