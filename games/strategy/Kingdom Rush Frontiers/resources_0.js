
  var Module = typeof Module !== 'undefined' ? Module : {};

  if (!Module.expectedDataFileDownloads) {
    Module.expectedDataFileDownloads = 0;
  }

  Module.expectedDataFileDownloads++;
  (function() {
    // When running as a pthread, FS operations are proxied to the main thread, so we don't need to
    // fetch the .data bundle on the worker
    if (Module['ENVIRONMENT_IS_PTHREAD']) return;
    var loadPackage = function(metadata) {

      var PACKAGE_PATH = '';
      if (typeof window === 'object') {
        PACKAGE_PATH = window['encodeURIComponent'](window.location.pathname.toString().substring(0, window.location.pathname.toString().lastIndexOf('/')) + '/');
      } else if (typeof process === 'undefined' && typeof location !== 'undefined') {
        // web worker
        PACKAGE_PATH = encodeURIComponent(location.pathname.toString().substring(0, location.pathname.toString().lastIndexOf('/')) + '/');
      }
      var PACKAGE_NAME = '/home/runner/work/twidytools-v2/twidytools-v2/games/strategy/Kingdom Rush Frontiers/resources_0.data';
      var REMOTE_PACKAGE_BASE = 'resources_0.data';
      if (typeof Module['locateFilePackage'] === 'function' && !Module['locateFile']) {
        Module['locateFile'] = Module['locateFilePackage'];
        err('warning: you defined Module.locateFilePackage, that has been renamed to Module.locateFile (using your locateFilePackage for now)');
      }
      var REMOTE_PACKAGE_NAME = Module['locateFile'] ? Module['locateFile'](REMOTE_PACKAGE_BASE, '') : REMOTE_PACKAGE_BASE;

      var REMOTE_PACKAGE_SIZE = metadata['remote_package_size'];
      var PACKAGE_UUID = metadata['package_uuid'];

      function fetchRemotePackage(packageName, packageSize, callback, errback) {
        if (typeof process === 'object' && typeof process.versions === 'object' && typeof process.versions.node === 'string') {
          require('fs').readFile(packageName, function(err, contents) {
            if (err) {
              errback(err);
            } else {
              callback(contents.buffer);
            }
          });
          return;
        }
        var xhr = new XMLHttpRequest();
        xhr.open('GET', packageName, true);
        xhr.responseType = 'arraybuffer';
        xhr.onprogress = function(event) {
          var url = packageName;
          var size = packageSize;
          if (event.total) size = event.total;
          if (event.loaded) {
            if (!xhr.addedTotal) {
              xhr.addedTotal = true;
              if (!Module.dataFileDownloads) Module.dataFileDownloads = {};
              Module.dataFileDownloads[url] = {
                loaded: event.loaded,
                total: size
              };
            } else {
              Module.dataFileDownloads[url].loaded = event.loaded;
            }
            var total = 0;
            var loaded = 0;
            var num = 0;
            for (var download in Module.dataFileDownloads) {
            var data = Module.dataFileDownloads[download];
              total += data.total;
              loaded += data.loaded;
              num++;
            }
            total = Math.ceil(total * Module.expectedDataFileDownloads/num);
            if (Module['setStatus']) Module['setStatus']('Downloading data... (' + loaded + '/' + total + ')');
          } else if (!Module.dataFileDownloads) {
            if (Module['setStatus']) Module['setStatus']('Downloading data...');
          }
        };
        xhr.onerror = function(event) {
          throw new Error("NetworkError for: " + packageName);
        }
        xhr.onload = function(event) {
          if (xhr.status == 200 || xhr.status == 304 || xhr.status == 206 || (xhr.status == 0 && xhr.response)) { // file URLs can return 0
            var packageData = xhr.response;
            callback(packageData);
          } else {
            throw new Error(xhr.statusText + " : " + xhr.responseURL);
          }
        };
        xhr.send(null);
      };

      function handleError(error) {
        console.error('package error:', error);
      };

    function runWithFS() {

      function assert(check, msg) {
        if (!check) throw msg + new Error().stack;
      }

      /** @constructor */
      function DataRequest(start, end, audio) {
        this.start = start;
        this.end = end;
        this.audio = audio;
      }
      DataRequest.prototype = {
        requests: {},
        open: function(mode, name) {
          this.name = name;
          this.requests[name] = this;
          Module['addRunDependency']('fp ' + this.name);
        },
        send: function() {},
        onload: function() {
          var byteArray = this.byteArray.subarray(this.start, this.end);
          this.finish(byteArray);
        },
        finish: function(byteArray) {
          var that = this;
          // canOwn this data in the filesystem, it is a slide into the heap that will never change
          Module['FS_createDataFile'](this.name, null, byteArray, true, true, true);
          Module['removeRunDependency']('fp ' + that.name);
          this.requests[this.name] = null;
        }
      };

      var files = metadata['files'];
      for (var i = 0; i < files.length; ++i) {
        new DataRequest(files[i]['start'], files[i]['end'], files[i]['audio'] || 0).open('GET', files[i]['filename']);
      }

        var indexedDB;
        if (typeof window === 'object') {
          indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        } else if (typeof location !== 'undefined') {
          // worker
          indexedDB = self.indexedDB;
        } else {
          throw 'using IndexedDB to cache data can only be done on a web page or in a web worker';
        }
        var IDB_RO = "readonly";
        var IDB_RW = "readwrite";
        var DB_NAME = "EM_PRELOAD_CACHE";
        var DB_VERSION = 1;
        var METADATA_STORE_NAME = 'METADATA';
        var PACKAGE_STORE_NAME = 'PACKAGES';
        function openDatabase(callback, errback) {
          try {
            var openRequest = indexedDB.open(DB_NAME, DB_VERSION);
          } catch (e) {
            return errback(e);
          }
          openRequest.onupgradeneeded = function(event) {
            var db = /** @type {IDBDatabase} */ (event.target.result);

            if (db.objectStoreNames.contains(PACKAGE_STORE_NAME)) {
              db.deleteObjectStore(PACKAGE_STORE_NAME);
            }
            var packages = db.createObjectStore(PACKAGE_STORE_NAME);

            if (db.objectStoreNames.contains(METADATA_STORE_NAME)) {
              db.deleteObjectStore(METADATA_STORE_NAME);
            }
            var metadata = db.createObjectStore(METADATA_STORE_NAME);
          };
          openRequest.onsuccess = function(event) {
            var db = /** @type {IDBDatabase} */ (event.target.result);
            callback(db);
          };
          openRequest.onerror = function(error) {
            errback(error);
          };
        };

        // This is needed as chromium has a limit on per-entry files in IndexedDB
        // https://cs.chromium.org/chromium/src/content/renderer/indexed_db/webidbdatabase_impl.cc?type=cs&sq=package:chromium&g=0&l=177
        // https://cs.chromium.org/chromium/src/out/Debug/gen/third_party/blink/public/mojom/indexeddb/indexeddb.mojom.h?type=cs&sq=package:chromium&g=0&l=60
        // We set the chunk size to 64MB to stay well-below the limit
        var CHUNK_SIZE = 64 * 1024 * 1024;

        function cacheRemotePackage(
          db,
          packageName,
          packageData,
          packageMeta,
          callback,
          errback
        ) {
          var transactionPackages = db.transaction([PACKAGE_STORE_NAME], IDB_RW);
          var packages = transactionPackages.objectStore(PACKAGE_STORE_NAME);
          var chunkSliceStart = 0;
          var nextChunkSliceStart = 0;
          var chunkCount = Math.ceil(packageData.byteLength / CHUNK_SIZE);
          var finishedChunks = 0;
          for (var chunkId = 0; chunkId < chunkCount; chunkId++) {
            nextChunkSliceStart += CHUNK_SIZE;
            var putPackageRequest = packages.put(
              packageData.slice(chunkSliceStart, nextChunkSliceStart),
              'package/' + packageName + '/' + chunkId
            );
            chunkSliceStart = nextChunkSliceStart;
            putPackageRequest.onsuccess = function(event) {
              finishedChunks++;
              if (finishedChunks == chunkCount) {
                var transaction_metadata = db.transaction(
                  [METADATA_STORE_NAME],
                  IDB_RW
                );
                var metadata = transaction_metadata.objectStore(METADATA_STORE_NAME);
                var putMetadataRequest = metadata.put(
                  {
                    'uuid': packageMeta.uuid,
                    'chunkCount': chunkCount
                  },
                  'metadata/' + packageName
                );
                putMetadataRequest.onsuccess = function(event) {
                  callback(packageData);
                };
                putMetadataRequest.onerror = function(error) {
                  errback(error);
                };
              }
            };
            putPackageRequest.onerror = function(error) {
              errback(error);
            };
          }
        }

        /* Check if there's a cached package, and if so whether it's the latest available */
        function checkCachedPackage(db, packageName, callback, errback) {
          var transaction = db.transaction([METADATA_STORE_NAME], IDB_RO);
          var metadata = transaction.objectStore(METADATA_STORE_NAME);
          var getRequest = metadata.get('metadata/' + packageName);
          getRequest.onsuccess = function(event) {
            var result = event.target.result;
            if (!result) {
              return callback(false, null);
            } else {
              return callback(PACKAGE_UUID === result['uuid'], result);
            }
          };
          getRequest.onerror = function(error) {
            errback(error);
          };
        }

        function fetchCachedPackage(db, packageName, metadata, callback, errback) {
          var transaction = db.transaction([PACKAGE_STORE_NAME], IDB_RO);
          var packages = transaction.objectStore(PACKAGE_STORE_NAME);

          var chunksDone = 0;
          var totalSize = 0;
          var chunkCount = metadata['chunkCount'];
          var chunks = new Array(chunkCount);

          for (var chunkId = 0; chunkId < chunkCount; chunkId++) {
            var getRequest = packages.get('package/' + packageName + '/' + chunkId);
            getRequest.onsuccess = function(event) {
              // If there's only 1 chunk, there's nothing to concatenate it with so we can just return it now
              if (chunkCount == 1) {
                callback(event.target.result);
              } else {
                chunksDone++;
                totalSize += event.target.result.byteLength;
                chunks.push(event.target.result);
                if (chunksDone == chunkCount) {
                  if (chunksDone == 1) {
                    callback(event.target.result);
                  } else {
                    var tempTyped = new Uint8Array(totalSize);
                    var byteOffset = 0;
                    for (var chunkId in chunks) {
                      var buffer = chunks[chunkId];
                      tempTyped.set(new Uint8Array(buffer), byteOffset);
                      byteOffset += buffer.byteLength;
                      buffer = undefined;
                    }
                    chunks = undefined;
                    callback(tempTyped.buffer);
                    tempTyped = undefined;
                  }
                }
              }
            };
            getRequest.onerror = function(error) {
              errback(error);
            };
          }
        }

      function processPackageData(arrayBuffer) {
        assert(arrayBuffer, 'Loading data file failed.');
        assert(arrayBuffer instanceof ArrayBuffer, 'bad input to processPackageData');
        var byteArray = new Uint8Array(arrayBuffer);
        var curr;
        // Reuse the bytearray from the XHR as the source for file reads.
          DataRequest.prototype.byteArray = byteArray;
          var files = metadata['files'];
          for (var i = 0; i < files.length; ++i) {
            DataRequest.prototype.requests[files[i].filename].onload();
          }          Module['removeRunDependency']('datafile_/home/runner/work/twidytools-v2/twidytools-v2/games/strategy/Kingdom Rush Frontiers/resources_0.data');

      };
      Module['addRunDependency']('datafile_/home/runner/work/twidytools-v2/twidytools-v2/games/strategy/Kingdom Rush Frontiers/resources_0.data');

      if (!Module.preloadResults) Module.preloadResults = {};

        function preloadFallback(error) {
          console.error(error);
          console.error('falling back to default preload behavior');
          fetchRemotePackage(REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE, processPackageData, handleError);
        };

        openDatabase(
          function(db) {
            checkCachedPackage(db, PACKAGE_PATH + PACKAGE_NAME,
              function(useCached, metadata) {
                Module.preloadResults[PACKAGE_NAME] = {fromCache: useCached};
                if (useCached) {
                  fetchCachedPackage(db, PACKAGE_PATH + PACKAGE_NAME, metadata, processPackageData, preloadFallback);
                } else {
                  fetchRemotePackage(REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE,
                    function(packageData) {
                      cacheRemotePackage(db, PACKAGE_PATH + PACKAGE_NAME, packageData, {uuid:PACKAGE_UUID}, processPackageData,
                        function(error) {
                          console.error(error);
                          processPackageData(packageData);
                        });
                    }
                  , preloadFallback);
                }
              }
            , preloadFallback);
          }
        , preloadFallback);

        if (Module['setStatus']) Module['setStatus']('Downloading...');

    }
    if (Module['calledRun']) {
      runWithFS();
    } else {
      if (!Module['preRun']) Module['preRun'] = [];
      Module["preRun"].push(runWithFS); // FS is not initialized yet, wait for it
    }

    }
    loadPackage({"files": [{"filename": "/enemies_desert-hd.plist", "start": 0, "end": 341828}, {"filename": "/level2_2_monsters.plist", "start": 341828, "end": 349655}, {"filename": "/level9_description.xml", "start": 349655, "end": 350588}, {"filename": "/level10_paths.plist", "start": 350588, "end": 515203}, {"filename": "/level7_paths.plist", "start": 515203, "end": 707514}, {"filename": "/level8_0_monsters.plist", "start": 707514, "end": 713922}, {"filename": "/level4_0_monsters.plist", "start": 713922, "end": 749990}, {"filename": "/gui_menu_sprite_campaign_32-hd.png", "start": 749990, "end": 854367}, {"filename": "/level0_2_monsters.plist", "start": 854367, "end": 860676}, {"filename": "/level4_description.xml", "start": 860676, "end": 861609}, {"filename": "/level_choice.plist", "start": 861609, "end": 863964}, {"filename": "/arial.ttf", "start": 863964, "end": 1637816}, {"filename": "/gui_menu_sprite_iron_32-hd.png", "start": 1637816, "end": 1729185}, {"filename": "/level5_1_monsters.plist", "start": 1729185, "end": 1734096}, {"filename": "/gui_menu_sprite_heroic_32-hd.png", "start": 1734096, "end": 1836591}, {"filename": "/mainmenu_spritesheet_32_1-hd.plist", "start": 1836591, "end": 1862679}, {"filename": "/level11_description.xml", "start": 1862679, "end": 1863612}, {"filename": "/level13_paths.plist", "start": 1863612, "end": 2155469}, {"filename": "/map_spritesheet_16_a_3-hd.plist", "start": 2155469, "end": 2193091}, {"filename": "/level2_0_monsters.plist", "start": 2193091, "end": 2200919}, {"filename": "/map_spritesheet_16_a-hd.png", "start": 2200919, "end": 2919681}, {"filename": "/cinematics_comic1-hd.plist", "start": 2919681, "end": 2922976}, {"filename": "/level7_1_monsters.plist", "start": 2922976, "end": 2943016}, {"filename": "/enemies_jungle_2-hd.plist", "start": 2943016, "end": 3018310}, {"filename": "/level7_2_monsters.plist", "start": 3018310, "end": 3038349}, {"filename": "/level3_0_monsters.plist", "start": 3038349, "end": 3062195}, {"filename": "/level12_2_monsters.plist", "start": 3062195, "end": 3068603}, {"filename": "/level1_description.xml", "start": 3068603, "end": 3069536}, {"filename": "/level11_2_monsters.plist", "start": 3069536, "end": 3075944}, {"filename": "/level2_1_monsters.plist", "start": 3075944, "end": 3083772}, {"filename": "/level11_1_monsters.plist", "start": 3083772, "end": 3090180}, {"filename": "/gui_menu_sprite_master_32-hd.plist", "start": 3090180, "end": 3091273}, {"filename": "/level3_2_monsters.plist", "start": 3091273, "end": 3115118}, {"filename": "/mainmenu_spritesheet_32_2-hd.png", "start": 3115118, "end": 3771987}, {"filename": "/level2_description.xml", "start": 3771987, "end": 3772920}, {"filename": "/common_spritesheet_16_na_2_IPAD2-hd.png", "start": 3772920, "end": 4288169}, {"filename": "/enemies_desert-hd.png", "start": 4288169, "end": 5416297}, {"filename": "/common_spritesheet_16_a_2-hd.plist", "start": 5416297, "end": 5445343}, {"filename": "/creep.xml", "start": 5445343, "end": 5469302}, {"filename": "/enemies_underground_2-hd.png", "start": 5469302, "end": 6010506}, {"filename": "/level3_paths.plist", "start": 6010506, "end": 6192022}, {"filename": "/common_spritesheet_16_na-hd.png", "start": 6192022, "end": 9717082}, {"filename": "/enemies_jungle-hd.plist", "start": 9717082, "end": 10260300}, {"filename": "/level8_paths.plist", "start": 10260300, "end": 10560873}, {"filename": "/Default@2x.png", "start": 10560873, "end": 10787720}, {"filename": "/Comic_Book.ttf", "start": 10787720, "end": 10815880}, {"filename": "/level4_1_monsters.plist", "start": 10815880, "end": 10851947}, {"filename": "/cinematics_comic1-hd.png", "start": 10851947, "end": 12075900}, {"filename": "/enemies_underground_3-hd.plist", "start": 12075900, "end": 12156575}, {"filename": "/level7_description.xml", "start": 12156575, "end": 12157508}, {"filename": "/level9_1_monsters.plist", "start": 12157508, "end": 12177547}, {"filename": "/level10_2_monsters.plist", "start": 12177547, "end": 12183955}, {"filename": "/level5_0_monsters.plist", "start": 12183955, "end": 12190362}, {"filename": "/level12_paths.plist", "start": 12190362, "end": 12495563}, {"filename": "/enemies_underground_2-hd.plist", "start": 12495563, "end": 12536993}, {"filename": "/level3_description.xml", "start": 12536993, "end": 12537926}, {"filename": "/ObelixPro.ttf", "start": 12537926, "end": 12583014}, {"filename": "/level9_2_monsters.plist", "start": 12583014, "end": 12603053}, {"filename": "/level0_description.xml", "start": 12603053, "end": 12603986}, {"filename": "/level2_paths.plist", "start": 12603986, "end": 12724416}, {"filename": "/level0_1_monsters.plist", "start": 12724416, "end": 12730726}, {"filename": "/level0_paths.plist", "start": 12730726, "end": 12849842}, {"filename": "/level1_paths.plist", "start": 12849842, "end": 12996193}, {"filename": "/level6_1_monsters.plist", "start": 12996193, "end": 13002396}, {"filename": "/enemies_jungle_2-hd.png", "start": 13002396, "end": 13277267}, {"filename": "/level10_1_monsters.plist", "start": 13277267, "end": 13283675}, {"filename": "/level1_1_monsters.plist", "start": 13283675, "end": 13317857}, {"filename": "/common_spritesheet_16_na_2_IPAD2-hd.plist", "start": 13317857, "end": 13358039}, {"filename": "/mainmenu_spritesheet_32_2-hd.plist", "start": 13358039, "end": 13379282}, {"filename": "/level1_0_monsters.plist", "start": 13379282, "end": 13413464}, {"filename": "/enemies_underground_3-hd.png", "start": 13413464, "end": 13778696}, {"filename": "/ingame_gui-hd.plist", "start": 13778696, "end": 14000454}, {"filename": "/gui_menu_sprite_master_32-hd.png", "start": 14000454, "end": 14230480}, {"filename": "/Marker Felt.ttf", "start": 14230480, "end": 18336324}, {"filename": "/level0_0_monsters.plist", "start": 18336324, "end": 18342634}, {"filename": "/level6_paths.plist", "start": 18342634, "end": 18559028}, {"filename": "/level8_2_monsters.plist", "start": 18559028, "end": 18565436}, {"filename": "/level9_paths.plist", "start": 18565436, "end": 18735101}, {"filename": "/level1_2_monsters.plist", "start": 18735101, "end": 18769282}, {"filename": "/level8_1_monsters.plist", "start": 18769282, "end": 18775690}, {"filename": "/level6_description.xml", "start": 18775690, "end": 18776623}, {"filename": "/level12_0_monsters.plist", "start": 18776623, "end": 18783031}, {"filename": "/level6_0_monsters.plist", "start": 18783031, "end": 18789439}, {"filename": "/credits_scene-hd.plist", "start": 18789439, "end": 18793798}, {"filename": "/credits_scene-hd.png", "start": 18793798, "end": 19033966}, {"filename": "/level3_1_monsters.plist", "start": 19033966, "end": 19057812}, {"filename": "/mainmenu_spritesheet_32_1-hd.png", "start": 19057812, "end": 19535485}, {"filename": "/level12_description.xml", "start": 19535485, "end": 19536418}, {"filename": "/level10_0_monsters.plist", "start": 19536418, "end": 19542827}, {"filename": "/level5_description.xml", "start": 19542827, "end": 19543765}, {"filename": "/ingame_gui-hd.png", "start": 19543765, "end": 21253275}, {"filename": "/level11_paths.plist", "start": 21253275, "end": 21670784}, {"filename": "/SohoGothicProMedium.ttf", "start": 21670784, "end": 21783072}, {"filename": "/gui_menu_sprite_heroic_32-hd.plist", "start": 21783072, "end": 21784166}, {"filename": "/level12_1_monsters.plist", "start": 21784166, "end": 21790574}, {"filename": "/level4_2_monsters.plist", "start": 21790574, "end": 21826640}, {"filename": "/enemies_underground-hd.png", "start": 21826640, "end": 23336867}, {"filename": "/enemies_desert_3-hd.plist", "start": 23336867, "end": 23398845}, {"filename": "/common_spritesheet_16_na-hd.plist", "start": 23398845, "end": 23450532}, {"filename": "/level11_0_monsters.plist", "start": 23450532, "end": 23456940}, {"filename": "/common_spritesheet_32-hd.plist", "start": 23456940, "end": 23476949}, {"filename": "/map_spritesheet_16_a-hd.plist", "start": 23476949, "end": 23514284}, {"filename": "/level5_paths.plist", "start": 23514284, "end": 23771453}, {"filename": "/level8_description.xml", "start": 23771453, "end": 23772386}, {"filename": "/gui_menu_sprite_campaign_32-hd.plist", "start": 23772386, "end": 23773485}, {"filename": "/level5_2_monsters.plist", "start": 23773485, "end": 23778396}, {"filename": "/common_spritesheet_32-hd.png", "start": 23778396, "end": 24049677}, {"filename": "/enemies_desert_3-hd.png", "start": 24049677, "end": 24607153}, {"filename": "/level7_0_monsters.plist", "start": 24607153, "end": 24627193}, {"filename": "/common_spritesheet_16_a_2-hd.png", "start": 24627193, "end": 24900511}, {"filename": "/gui_menu_sprite_iron_32-hd.plist", "start": 24900511, "end": 24901600}, {"filename": "/level4_paths.plist", "start": 24901600, "end": 25080218}, {"filename": "/enemies_jungle-hd.png", "start": 25080218, "end": 28028507}, {"filename": "/level10_description.xml", "start": 28028507, "end": 28029377}, {"filename": "/enemies_underground-hd.plist", "start": 28029377, "end": 28265714}, {"filename": "/level9_0_monsters.plist", "start": 28265714, "end": 28285754}], "remote_package_size": 28285754, "package_uuid": "9b3bb3be-184f-42a0-87c2-202a23d3d239"});

  })();
