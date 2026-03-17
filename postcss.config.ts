export default {
    plugins: {
        'postcss-nesting': {},
        'postcss-prefixer': {
            prefix: process.env.NODE_ENV === 'production' ? 'aiti-guru-test-' : 'aiti-',
            ignore: [
                /^\.antd?-/,
            ],
            ignoreAndStop: [],
        }
    }
};
