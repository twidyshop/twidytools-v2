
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
    loadPackage({"files": [{"filename": "/level10_0_monsters.plist", "start": 0, "end": 6409}, {"filename": "/level5_description.xml", "start": 6409, "end": 7347}, {"filename": "/arial.ttf", "start": 7347, "end": 781199}, {"filename": "/enemies_underground_3-hd.png", "start": 781199, "end": 1146431}, {"filename": "/ingame_gui-hd.png", "start": 1146431, "end": 2855941}, {"filename": "/gui_menu_sprite_iron_32-hd.plist", "start": 2855941, "end": 2857030}, {"filename": "/map_spritesheet_16_a_3-hd.plist", "start": 2857030, "end": 2894652}, {"filename": "/level7_2_monsters.plist", "start": 2894652, "end": 2914691}, {"filename": "/enemies_jungle-hd.png", "start": 2914691, "end": 5862980}, {"filename": "/ObelixPro.ttf", "start": 5862980, "end": 5908068}, {"filename": "/gui_menu_sprite_campaign_32-hd.plist", "start": 5908068, "end": 5909167}, {"filename": "/level5_0_monsters.plist", "start": 5909167, "end": 5915574}, {"filename": "/Comic_Book.ttf", "start": 5915574, "end": 5943734}, {"filename": "/common_spritesheet_16_a_2-hd.plist", "start": 5943734, "end": 5972780}, {"filename": "/level6_1_monsters.plist", "start": 5972780, "end": 5978983}, {"filename": "/gui_menu_sprite_heroic_32-hd.plist", "start": 5978983, "end": 5980077}, {"filename": "/level12_1_monsters.plist", "start": 5980077, "end": 5986485}, {"filename": "/level6_description.xml", "start": 5986485, "end": 5987418}, {"filename": "/level4_1_monsters.plist", "start": 5987418, "end": 6023485}, {"filename": "/enemies_jungle-hd.plist", "start": 6023485, "end": 6566703}, {"filename": "/level9_1_monsters.plist", "start": 6566703, "end": 6586742}, {"filename": "/level_choice.plist", "start": 6586742, "end": 6589097}, {"filename": "/level11_paths.plist", "start": 6589097, "end": 7006606}, {"filename": "/cinematics_comic1-hd.png", "start": 7006606, "end": 8230559}, {"filename": "/level3_paths.plist", "start": 8230559, "end": 8412075}, {"filename": "/common_spritesheet_32-hd.png", "start": 8412075, "end": 8683356}, {"filename": "/level11_description.xml", "start": 8683356, "end": 8684289}, {"filename": "/level0_description.xml", "start": 8684289, "end": 8685222}, {"filename": "/level2_1_monsters.plist", "start": 8685222, "end": 8693050}, {"filename": "/level2_paths.plist", "start": 8693050, "end": 8813480}, {"filename": "/level4_0_monsters.plist", "start": 8813480, "end": 8849548}, {"filename": "/SohoGothicProMedium.ttf", "start": 8849548, "end": 8961836}, {"filename": "/common_spritesheet_16_na-hd.png", "start": 8961836, "end": 12486896}, {"filename": "/level5_2_monsters.plist", "start": 12486896, "end": 12491807}, {"filename": "/enemies_desert-hd.png", "start": 12491807, "end": 13619935}, {"filename": "/mainmenu_spritesheet_32_2-hd.plist", "start": 13619935, "end": 13641178}, {"filename": "/level13_paths.plist", "start": 13641178, "end": 13933035}, {"filename": "/Marker Felt.ttf", "start": 13933035, "end": 18038879}, {"filename": "/level0_1_monsters.plist", "start": 18038879, "end": 18045189}, {"filename": "/level3_1_monsters.plist", "start": 18045189, "end": 18069035}, {"filename": "/level0_0_monsters.plist", "start": 18069035, "end": 18075345}, {"filename": "/gui_menu_sprite_campaign_32-hd.png", "start": 18075345, "end": 18179722}, {"filename": "/level5_1_monsters.plist", "start": 18179722, "end": 18184633}, {"filename": "/mainmenu_spritesheet_32_1-hd.png", "start": 18184633, "end": 18662306}, {"filename": "/level10_paths.plist", "start": 18662306, "end": 18826921}, {"filename": "/level10_1_monsters.plist", "start": 18826921, "end": 18833329}, {"filename": "/level12_0_monsters.plist", "start": 18833329, "end": 18839737}, {"filename": "/level9_0_monsters.plist", "start": 18839737, "end": 18859777}, {"filename": "/level9_2_monsters.plist", "start": 18859777, "end": 18879816}, {"filename": "/level11_1_monsters.plist", "start": 18879816, "end": 18886224}, {"filename": "/Default@2x.png", "start": 18886224, "end": 19113071}, {"filename": "/mainmenu_spritesheet_32_2-hd.png", "start": 19113071, "end": 19769940}, {"filename": "/map_spritesheet_16_a-hd.png", "start": 19769940, "end": 20488702}, {"filename": "/enemies_underground_3-hd.plist", "start": 20488702, "end": 20569377}, {"filename": "/level8_description.xml", "start": 20569377, "end": 20570310}, {"filename": "/level7_1_monsters.plist", "start": 20570310, "end": 20590350}, {"filename": "/level3_description.xml", "start": 20590350, "end": 20591283}, {"filename": "/level2_description.xml", "start": 20591283, "end": 20592216}, {"filename": "/gui_menu_sprite_master_32-hd.plist", "start": 20592216, "end": 20593309}, {"filename": "/level10_2_monsters.plist", "start": 20593309, "end": 20599717}, {"filename": "/level4_2_monsters.plist", "start": 20599717, "end": 20635783}, {"filename": "/common_spritesheet_16_na_2_IPAD2-hd.plist", "start": 20635783, "end": 20675965}, {"filename": "/mainmenu_spritesheet_32_1-hd.plist", "start": 20675965, "end": 20702053}, {"filename": "/level1_2_monsters.plist", "start": 20702053, "end": 20736234}, {"filename": "/level7_0_monsters.plist", "start": 20736234, "end": 20756274}, {"filename": "/common_spritesheet_16_na_2_IPAD2-hd.png", "start": 20756274, "end": 21271523}, {"filename": "/enemies_underground-hd.plist", "start": 21271523, "end": 21507860}, {"filename": "/common_spritesheet_16_na-hd.plist", "start": 21507860, "end": 21559547}, {"filename": "/enemies_jungle_2-hd.png", "start": 21559547, "end": 21834418}, {"filename": "/level1_paths.plist", "start": 21834418, "end": 21980769}, {"filename": "/enemies_desert-hd.plist", "start": 21980769, "end": 22322597}, {"filename": "/level6_paths.plist", "start": 22322597, "end": 22538991}, {"filename": "/level8_paths.plist", "start": 22538991, "end": 22839564}, {"filename": "/level8_2_monsters.plist", "start": 22839564, "end": 22845972}, {"filename": "/level2_0_monsters.plist", "start": 22845972, "end": 22853800}, {"filename": "/level7_paths.plist", "start": 22853800, "end": 23046111}, {"filename": "/level3_2_monsters.plist", "start": 23046111, "end": 23069956}, {"filename": "/level11_0_monsters.plist", "start": 23069956, "end": 23076364}, {"filename": "/level1_0_monsters.plist", "start": 23076364, "end": 23110546}, {"filename": "/level2_2_monsters.plist", "start": 23110546, "end": 23118373}, {"filename": "/enemies_desert_3-hd.plist", "start": 23118373, "end": 23180351}, {"filename": "/credits_scene-hd.png", "start": 23180351, "end": 23420519}, {"filename": "/level4_paths.plist", "start": 23420519, "end": 23599137}, {"filename": "/level11_2_monsters.plist", "start": 23599137, "end": 23605545}, {"filename": "/common_spritesheet_32-hd.plist", "start": 23605545, "end": 23625554}, {"filename": "/level12_description.xml", "start": 23625554, "end": 23626487}, {"filename": "/level4_description.xml", "start": 23626487, "end": 23627420}, {"filename": "/level0_paths.plist", "start": 23627420, "end": 23746536}, {"filename": "/level7_description.xml", "start": 23746536, "end": 23747469}, {"filename": "/enemies_desert_3-hd.png", "start": 23747469, "end": 24304945}, {"filename": "/creep.xml", "start": 24304945, "end": 24328904}, {"filename": "/enemies_jungle_2-hd.plist", "start": 24328904, "end": 24404198}, {"filename": "/level10_description.xml", "start": 24404198, "end": 24405068}, {"filename": "/level9_paths.plist", "start": 24405068, "end": 24574733}, {"filename": "/level6_0_monsters.plist", "start": 24574733, "end": 24581141}, {"filename": "/common_spritesheet_16_a_2-hd.png", "start": 24581141, "end": 24854459}, {"filename": "/level1_1_monsters.plist", "start": 24854459, "end": 24888641}, {"filename": "/map_spritesheet_16_a-hd.plist", "start": 24888641, "end": 24925976}, {"filename": "/level8_0_monsters.plist", "start": 24925976, "end": 24932384}, {"filename": "/enemies_underground_2-hd.plist", "start": 24932384, "end": 24973814}, {"filename": "/level3_0_monsters.plist", "start": 24973814, "end": 24997660}, {"filename": "/gui_menu_sprite_master_32-hd.png", "start": 24997660, "end": 25227686}, {"filename": "/gui_menu_sprite_iron_32-hd.png", "start": 25227686, "end": 25319055}, {"filename": "/enemies_underground-hd.png", "start": 25319055, "end": 26829282}, {"filename": "/gui_menu_sprite_heroic_32-hd.png", "start": 26829282, "end": 26931777}, {"filename": "/enemies_underground_2-hd.png", "start": 26931777, "end": 27472981}, {"filename": "/level12_paths.plist", "start": 27472981, "end": 27778182}, {"filename": "/cinematics_comic1-hd.plist", "start": 27778182, "end": 27781477}, {"filename": "/credits_scene-hd.plist", "start": 27781477, "end": 27785836}, {"filename": "/ingame_gui-hd.plist", "start": 27785836, "end": 28007594}, {"filename": "/level1_description.xml", "start": 28007594, "end": 28008527}, {"filename": "/level5_paths.plist", "start": 28008527, "end": 28265696}, {"filename": "/level0_2_monsters.plist", "start": 28265696, "end": 28272005}, {"filename": "/level8_1_monsters.plist", "start": 28272005, "end": 28278413}, {"filename": "/level12_2_monsters.plist", "start": 28278413, "end": 28284821}, {"filename": "/level9_description.xml", "start": 28284821, "end": 28285754}], "remote_package_size": 28285754, "package_uuid": "e5b44d77-df92-4756-948e-7e6f05d5ca23"});

  })();
