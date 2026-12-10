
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
      var PACKAGE_NAME = '/home/runner/work/twidytools-v2/twidytools-v2/games/strategy/Kingdom Rush Frontiers/resources_1.data';
      var REMOTE_PACKAGE_BASE = 'resources_1.data';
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
Module['FS_createPath']("/", "sound", true, true);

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
          }          Module['removeRunDependency']('datafile_/home/runner/work/twidytools-v2/twidytools-v2/games/strategy/Kingdom Rush Frontiers/resources_1.data');

      };
      Module['addRunDependency']('datafile_/home/runner/work/twidytools-v2/twidytools-v2/games/strategy/Kingdom Rush Frontiers/resources_1.data');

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
    loadPackage({"files": [{"filename": "/map_spritesheet_16_na-hd.plist", "start": 0, "end": 45192}, {"filename": "/map_spritesheet_32-hd.plist", "start": 45192, "end": 224396}, {"filename": "/map_spritesheet_32_2-hd.png", "start": 224396, "end": 2255330}, {"filename": "/map_spritesheet_16_a_3-hd.png", "start": 2255330, "end": 4743251}, {"filename": "/map_spritesheet_16_na_2-hd.plist", "start": 4743251, "end": 4766962}, {"filename": "/map_spritesheet_32_2-hd.plist", "start": 4766962, "end": 4986881}, {"filename": "/map_spritesheet_16_na_2-hd.png", "start": 4986881, "end": 5854847}, {"filename": "/map_spritesheet_32-hd.png", "start": 5854847, "end": 8287063}, {"filename": "/savage_music_theme.mp3", "start": 8287063, "end": 8519290, "audio": 1}, {"filename": "/map_spritesheet_16_na-hd.png", "start": 8519290, "end": 11565045}, {"filename": "/sound/Sound_TowerSell.wav", "start": 11565045, "end": 11746885, "audio": 1}, {"filename": "/sound/Sound_ArrowHit2.wav", "start": 11746885, "end": 11794069, "audio": 1}, {"filename": "/sound/Sound_TowerBuilding.wav", "start": 11794069, "end": 11898597, "audio": 1}, {"filename": "/sound/Sound_QuestFailed.wav", "start": 11898597, "end": 12011317, "audio": 1}, {"filename": "/sound/archmage_attack.wav", "start": 12011317, "end": 12093317, "audio": 1}, {"filename": "/sound/Sound_ArrowRelease3.wav", "start": 12093317, "end": 12117973, "audio": 1}, {"filename": "/sound/Sound_Bomb1.wav", "start": 12117973, "end": 12228645, "audio": 1}, {"filename": "/sound/Barrack_Taunt2.wav", "start": 12228645, "end": 12304501, "audio": 1}, {"filename": "/sound/Barrack_Ready.wav", "start": 12304501, "end": 12419269, "audio": 1}, {"filename": "/sound/archmage_taunt_ready.wav", "start": 12419269, "end": 12529941, "audio": 1}, {"filename": "/sound/assassin_taunt_ready.wav", "start": 12529941, "end": 12620133, "audio": 1}, {"filename": "/sound/archmage_precharge.wav", "start": 12620133, "end": 12673461, "audio": 1}, {"filename": "/sound/Barrack_Taunt1.wav", "start": 12673461, "end": 12749317, "audio": 1}, {"filename": "/sound/Sound_TowerOpenDoor.wav", "start": 12749317, "end": 12920917, "audio": 1}, {"filename": "/sound/Mage_Taunt2.wav", "start": 12920917, "end": 13278885, "audio": 1}, {"filename": "/sound/Sound_VictoryCheer.wav", "start": 13278885, "end": 13350645, "audio": 1}, {"filename": "/sound/axlethrower_taunt_totem1.wav", "start": 13350645, "end": 13449029, "audio": 1}, {"filename": "/sound/boss_mono_chimps_1.wav", "start": 13449029, "end": 13561749, "audio": 1}, {"filename": "/sound/Artillery_Ready.wav", "start": 13561749, "end": 13643749, "audio": 1}, {"filename": "/sound/GUITransitionClose.wav", "start": 13643749, "end": 13734027, "audio": 1}, {"filename": "/sound/Sound_WinStars.wav", "start": 13734027, "end": 13848795, "audio": 1}, {"filename": "/sound/boss_efreeti_clapping.wav", "start": 13848795, "end": 14317355, "audio": 1}, {"filename": "/sound/boss_mono_chimps_3.wav", "start": 14317355, "end": 14448507, "audio": 1}, {"filename": "/sound/Mage_Ready.wav", "start": 14448507, "end": 14573515, "audio": 1}, {"filename": "/sound/Sound_WaveIncoming.wav", "start": 14573515, "end": 15323675, "audio": 1}, {"filename": "/sound/Sound_ArrowHit3.wav", "start": 15323675, "end": 15362667, "audio": 1}, {"filename": "/sound/Sound_MageShot.wav", "start": 15362667, "end": 15509691, "audio": 1}, {"filename": "/sound/axlethrower_totem_vanish.wav", "start": 15509691, "end": 15542539, "audio": 1}, {"filename": "/sound/Archer_Taunt1.wav", "start": 15542539, "end": 15630683, "audio": 1}, {"filename": "/sound/Mage_Taunt1.wav", "start": 15630683, "end": 15712683, "audio": 1}, {"filename": "/sound/Sound_TowerUpgrade.wav", "start": 15712683, "end": 16014331, "audio": 1}, {"filename": "/sound/boss_efreeti_evillaugh.wav", "start": 16014331, "end": 16178251, "audio": 1}, {"filename": "/sound/Sound_LooseLife.wav", "start": 16178251, "end": 16258203, "audio": 1}, {"filename": "/sound/Sound_ArrowRelease2.wav", "start": 16258203, "end": 16286955, "audio": 1}, {"filename": "/sound/Archer_Ready.wav", "start": 16286955, "end": 16377147, "audio": 1}, {"filename": "/sound/Reinforcements_Event2.wav", "start": 16377147, "end": 16467339, "audio": 1}, {"filename": "/sound/Sound_NextWaveReady.wav", "start": 16467339, "end": 16646107, "audio": 1}, {"filename": "/sound/archmage_twister.wav", "start": 16646107, "end": 16818219, "audio": 1}, {"filename": "/sound/axlethrower_totem_weakness.wav", "start": 16818219, "end": 16947323, "audio": 1}, {"filename": "/sound/Barrack_Move.wav", "start": 16947323, "end": 17014987, "audio": 1}, {"filename": "/sound/Sound_FireballHit.wav", "start": 17014987, "end": 17090843, "audio": 1}, {"filename": "/sound/Sound_FireballUnleash.wav", "start": 17090843, "end": 17154411, "audio": 1}, {"filename": "/sound/GUITransitionOpen.wav", "start": 17154411, "end": 17188241, "audio": 1}, {"filename": "/sound/Map_Theme_1.wav", "start": 17188241, "end": 26024929, "audio": 1}, {"filename": "/sound/Archer_Taunt2.wav", "start": 26024929, "end": 26104881, "audio": 1}, {"filename": "/sound/boss_efreeti_death.wav", "start": 26104881, "end": 26740353, "audio": 1}, {"filename": "/sound/Sound_QuestCompleted.wav", "start": 26740353, "end": 26934993, "audio": 1}, {"filename": "/sound/Sound_GUIOpenTowerMenu.wav", "start": 26934993, "end": 27101473, "audio": 1}, {"filename": "/sound/Sound_GUIButtonCommon.wav", "start": 27101473, "end": 27135303, "audio": 1}, {"filename": "/sound/Artillery_Taunt2.wav", "start": 27135303, "end": 27268503, "audio": 1}, {"filename": "/sound/boss_mono_chimps_2.wav", "start": 27268503, "end": 27364839, "audio": 1}, {"filename": "/sound/Artillery_Taunt1.wav", "start": 27364839, "end": 27495991, "audio": 1}, {"filename": "/sound/Sound_SoldiersFighting.wav", "start": 27495991, "end": 28951687, "audio": 1}, {"filename": "/sound/Sound_RallyPointPlaced.wav", "start": 28951687, "end": 29043927, "audio": 1}, {"filename": "/sound/axlethrower_totem_spirits.wav", "start": 29043927, "end": 29189415, "audio": 1}, {"filename": "/sound/boss_mono_chestdrum.wav", "start": 29189415, "end": 29308279, "audio": 1}], "remote_package_size": 29308279, "package_uuid": "eec7395e-ff20-43ed-a4f6-46b15eff411c"});

  })();
