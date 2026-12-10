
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
    loadPackage({"files": [{"filename": "/map_spritesheet_32-hd.png", "start": 0, "end": 2432216}, {"filename": "/map_spritesheet_16_na_2-hd.png", "start": 2432216, "end": 3300182}, {"filename": "/savage_music_theme.mp3", "start": 3300182, "end": 3532409, "audio": 1}, {"filename": "/map_spritesheet_16_a_3-hd.png", "start": 3532409, "end": 6020330}, {"filename": "/map_spritesheet_16_na_2-hd.plist", "start": 6020330, "end": 6044041}, {"filename": "/map_spritesheet_16_na-hd.plist", "start": 6044041, "end": 6089233}, {"filename": "/map_spritesheet_32_2-hd.png", "start": 6089233, "end": 8120167}, {"filename": "/map_spritesheet_16_na-hd.png", "start": 8120167, "end": 11165922}, {"filename": "/map_spritesheet_32-hd.plist", "start": 11165922, "end": 11345126}, {"filename": "/map_spritesheet_32_2-hd.plist", "start": 11345126, "end": 11565045}, {"filename": "/sound/Map_Theme_1.wav", "start": 11565045, "end": 20401733, "audio": 1}, {"filename": "/sound/Sound_VictoryCheer.wav", "start": 20401733, "end": 20473493, "audio": 1}, {"filename": "/sound/Sound_ArrowRelease3.wav", "start": 20473493, "end": 20498149, "audio": 1}, {"filename": "/sound/Sound_TowerSell.wav", "start": 20498149, "end": 20679989, "audio": 1}, {"filename": "/sound/Sound_TowerUpgrade.wav", "start": 20679989, "end": 20981637, "audio": 1}, {"filename": "/sound/Sound_TowerOpenDoor.wav", "start": 20981637, "end": 21153237, "audio": 1}, {"filename": "/sound/Sound_FireballUnleash.wav", "start": 21153237, "end": 21216805, "audio": 1}, {"filename": "/sound/Artillery_Ready.wav", "start": 21216805, "end": 21298805, "audio": 1}, {"filename": "/sound/Sound_Bomb1.wav", "start": 21298805, "end": 21409477, "audio": 1}, {"filename": "/sound/boss_mono_chimps_1.wav", "start": 21409477, "end": 21522197, "audio": 1}, {"filename": "/sound/Sound_QuestFailed.wav", "start": 21522197, "end": 21634917, "audio": 1}, {"filename": "/sound/Barrack_Taunt2.wav", "start": 21634917, "end": 21710773, "audio": 1}, {"filename": "/sound/Mage_Ready.wav", "start": 21710773, "end": 21835781, "audio": 1}, {"filename": "/sound/boss_mono_chimps_3.wav", "start": 21835781, "end": 21966933, "audio": 1}, {"filename": "/sound/Sound_QuestCompleted.wav", "start": 21966933, "end": 22161573, "audio": 1}, {"filename": "/sound/boss_mono_chestdrum.wav", "start": 22161573, "end": 22280437, "audio": 1}, {"filename": "/sound/Sound_FireballHit.wav", "start": 22280437, "end": 22356293, "audio": 1}, {"filename": "/sound/Sound_LooseLife.wav", "start": 22356293, "end": 22436245, "audio": 1}, {"filename": "/sound/boss_efreeti_clapping.wav", "start": 22436245, "end": 22904805, "audio": 1}, {"filename": "/sound/Sound_TowerBuilding.wav", "start": 22904805, "end": 23009333, "audio": 1}, {"filename": "/sound/Artillery_Taunt2.wav", "start": 23009333, "end": 23142533, "audio": 1}, {"filename": "/sound/axlethrower_totem_vanish.wav", "start": 23142533, "end": 23175381, "audio": 1}, {"filename": "/sound/boss_efreeti_death.wav", "start": 23175381, "end": 23810853, "audio": 1}, {"filename": "/sound/Mage_Taunt1.wav", "start": 23810853, "end": 23892853, "audio": 1}, {"filename": "/sound/Barrack_Move.wav", "start": 23892853, "end": 23960517, "audio": 1}, {"filename": "/sound/Sound_GUIOpenTowerMenu.wav", "start": 23960517, "end": 24126997, "audio": 1}, {"filename": "/sound/Sound_WinStars.wav", "start": 24126997, "end": 24241765, "audio": 1}, {"filename": "/sound/Sound_NextWaveReady.wav", "start": 24241765, "end": 24420533, "audio": 1}, {"filename": "/sound/axlethrower_taunt_totem1.wav", "start": 24420533, "end": 24518917, "audio": 1}, {"filename": "/sound/Sound_MageShot.wav", "start": 24518917, "end": 24665941, "audio": 1}, {"filename": "/sound/Sound_RallyPointPlaced.wav", "start": 24665941, "end": 24758181, "audio": 1}, {"filename": "/sound/GUITransitionOpen.wav", "start": 24758181, "end": 24792011, "audio": 1}, {"filename": "/sound/Barrack_Ready.wav", "start": 24792011, "end": 24906779, "audio": 1}, {"filename": "/sound/Sound_WaveIncoming.wav", "start": 24906779, "end": 25656939, "audio": 1}, {"filename": "/sound/archmage_taunt_ready.wav", "start": 25656939, "end": 25767611, "audio": 1}, {"filename": "/sound/axlethrower_totem_spirits.wav", "start": 25767611, "end": 25913099, "audio": 1}, {"filename": "/sound/Mage_Taunt2.wav", "start": 25913099, "end": 26271067, "audio": 1}, {"filename": "/sound/Sound_ArrowHit2.wav", "start": 26271067, "end": 26318251, "audio": 1}, {"filename": "/sound/Reinforcements_Event2.wav", "start": 26318251, "end": 26408443, "audio": 1}, {"filename": "/sound/axlethrower_totem_weakness.wav", "start": 26408443, "end": 26537547, "audio": 1}, {"filename": "/sound/Sound_GUIButtonCommon.wav", "start": 26537547, "end": 26571377, "audio": 1}, {"filename": "/sound/Sound_ArrowRelease2.wav", "start": 26571377, "end": 26600129, "audio": 1}, {"filename": "/sound/archmage_twister.wav", "start": 26600129, "end": 26772241, "audio": 1}, {"filename": "/sound/Barrack_Taunt1.wav", "start": 26772241, "end": 26848097, "audio": 1}, {"filename": "/sound/archmage_precharge.wav", "start": 26848097, "end": 26901425, "audio": 1}, {"filename": "/sound/Sound_SoldiersFighting.wav", "start": 26901425, "end": 28357121, "audio": 1}, {"filename": "/sound/Archer_Taunt2.wav", "start": 28357121, "end": 28437073, "audio": 1}, {"filename": "/sound/assassin_taunt_ready.wav", "start": 28437073, "end": 28527265, "audio": 1}, {"filename": "/sound/boss_efreeti_evillaugh.wav", "start": 28527265, "end": 28691185, "audio": 1}, {"filename": "/sound/Artillery_Taunt1.wav", "start": 28691185, "end": 28822337, "audio": 1}, {"filename": "/sound/Sound_ArrowHit3.wav", "start": 28822337, "end": 28861329, "audio": 1}, {"filename": "/sound/Archer_Taunt1.wav", "start": 28861329, "end": 28949473, "audio": 1}, {"filename": "/sound/Archer_Ready.wav", "start": 28949473, "end": 29039665, "audio": 1}, {"filename": "/sound/archmage_attack.wav", "start": 29039665, "end": 29121665, "audio": 1}, {"filename": "/sound/boss_mono_chimps_2.wav", "start": 29121665, "end": 29218001, "audio": 1}, {"filename": "/sound/GUITransitionClose.wav", "start": 29218001, "end": 29308279, "audio": 1}], "remote_package_size": 29308279, "package_uuid": "471db586-9e58-493b-ac93-1a2915a91d51"});

  })();
