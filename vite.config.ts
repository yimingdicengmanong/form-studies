export default {
 base:'./',
 resolve:{alias:{vue:'vue/dist/vue.esm-bundler.js'}},
 build:{rollupOptions:{input:['index.html','sola/index.html','orbit/index.html','linden/index.html']}}
}
