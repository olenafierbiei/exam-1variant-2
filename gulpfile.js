const gulp = require('gulp');
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');

function buildStyles() {
  return gulp.src('styles.css')
    .pipe(autoprefixer.default({ // Додаємо .default тут
      overrideBrowserslist: ['last 2 versions'],
      cascade: false
    }))
    .pipe(cleanCSS())
    .pipe(gulp.dest('dist'));
}

exports.styles = buildStyles;
function watchFiles() {
  gulp.watch('style.css', buildStyles);
}
exports.watch = watchFiles;