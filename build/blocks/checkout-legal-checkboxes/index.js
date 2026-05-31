/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./resources/js/blocks/checkout-legal-checkboxes/block.js"
/*!****************************************************************!*\
  !*** ./resources/js/blocks/checkout-legal-checkboxes/block.js ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ LegalCheckboxesBlock)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);



const {
  CheckboxControl
} = window.wc.blocksComponents;
const {
  useCheckoutExtensionData,
  useCheckoutValidation
} = window.wc.blocksCheckout;
function LegalCheckboxesBlock() {
  const [checkboxes, setCheckboxes] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [states, setStates] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const [loading, setLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const {
    setExtensionData
  } = useCheckoutExtensionData('polski');
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const fetchCheckboxes = async () => {
      try {
        const response = await wp.apiFetch({
          path: '/polski/v1/checkboxes'
        });
        const visible = response.filter(cb => cb.enabled && !cb.hide_input);
        setCheckboxes(visible);
        const initial = {};
        visible.forEach(cb => {
          initial[cb.id] = false;
        });
        setStates(initial);
      } catch {
        // Fallback: empty, classic checkout will handle.
      } finally {
        setLoading(false);
      }
    };
    fetchCheckboxes();
  }, []);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setExtensionData('checkboxes', states);
  }, [states, setExtensionData]);
  useCheckoutValidation(() => {
    const errors = {};
    for (const cb of checkboxes) {
      if (cb.type === 'required' && !states[cb.id]) {
        errors[cb.id] = cb.error_message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('This field is required.', 'polski');
      }
    }
    if (Object.keys(errors).length > 0) {
      return {
        errorMessage: Object.values(errors)[0]
      };
    }
    return true;
  });
  const handleChange = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)((id, checked) => {
    setStates(prev => ({
      ...prev,
      [id]: checked
    }));
  }, []);
  if (loading || checkboxes.length === 0) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
    className: "polski-legal-checkboxes polski-legal-checkboxes--block",
    children: checkboxes.map(cb => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
      className: `polski-checkbox polski-checkbox--${cb.id}`,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(CheckboxControl, {
        id: `polski-checkbox-${cb.id}`,
        checked: states[cb.id] || false,
        onChange: checked => handleChange(cb.id, checked),
        hasError: cb.type === 'required' && states[cb.id] === false,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
          dangerouslySetInnerHTML: {
            __html: cb.label
          }
        }), cb.type === 'required' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("abbr", {
          className: "required",
          title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('required', 'polski'),
          children: "*"
        })]
      })
    }, cb.id))
  });
}

/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

module.exports = window["ReactJSXRuntime"];

/***/ },

/***/ "@wordpress/element"
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["element"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["i18n"];

/***/ },

/***/ "./resources/js/blocks/checkout-legal-checkboxes/block.json"
/*!******************************************************************!*\
  !*** ./resources/js/blocks/checkout-legal-checkboxes/block.json ***!
  \******************************************************************/
(module) {

module.exports = /*#__PURE__*/JSON.parse('{"name":"polski/checkout-legal-checkboxes","version":"1.10.0","title":"Legal Checkboxes","description":"Checkout consent and acknowledgement checkboxes for WooCommerce stores in Poland.","category":"woocommerce","parent":["woocommerce/checkout-totals-block"],"script":"file:./index.js","attributes":{},"textdomain":"polski","apiVersion":3}');

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!****************************************************************!*\
  !*** ./resources/js/blocks/checkout-legal-checkboxes/index.js ***!
  \****************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _block_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./block.js */ "./resources/js/blocks/checkout-legal-checkboxes/block.js");
/* harmony import */ var _block_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./block.json */ "./resources/js/blocks/checkout-legal-checkboxes/block.json");


const {
  registerCheckoutBlock
} = window.wc.blocksCheckout;
registerCheckoutBlock({
  metadata: _block_json__WEBPACK_IMPORTED_MODULE_1__,
  component: _block_js__WEBPACK_IMPORTED_MODULE_0__["default"]
});
})();

/******/ })()
;
//# sourceMappingURL=index.js.map