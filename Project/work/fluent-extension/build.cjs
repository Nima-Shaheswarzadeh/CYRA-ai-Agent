const esbuild=require('esbuild');
esbuild.buildSync({entryPoints:[__dirname+'/entry.js'],bundle:true,format:'esm',target:'chrome120',outfile:__dirname+'/../../outputs/NavaAgent/extension/vendor/popup.bundle.js',minify:true,legalComments:'eof'});
