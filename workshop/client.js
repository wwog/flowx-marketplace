var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all2) => {
  for (var name in all2)
    __defProp(target, name, { get: all2[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/xmlchars/xml/1.0/ed5.js
var require_ed5 = __commonJS({
  "node_modules/xmlchars/xml/1.0/ed5.js"(exports) {
    "use strict";
    /**
     * Character classes and associated utilities for the 5th edition of XML 1.0.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CHAR = "	\n\r -\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}";
    exports.S = " 	\r\n";
    exports.NAME_START_CHAR = ":A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
    exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
    exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
    exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
    exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
    exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
    exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
    exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    exports.S_LIST = [SPACE, NL, CR, TAB];
    function isChar(c) {
      return c >= SPACE && c <= 55295 || c === NL || c === CR || c === TAB || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports.isChar = isChar;
    function isS(c) {
      return c === SPACE || c === NL || c === CR || c === TAB;
    }
    exports.isS = isS;
    function isNameStartChar(c) {
      return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports.isNameStartChar = isNameStartChar;
    function isNameChar(c) {
      return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
    }
    exports.isNameChar = isNameChar;
  }
});

// node_modules/xmlchars/xml/1.1/ed2.js
var require_ed2 = __commonJS({
  "node_modules/xmlchars/xml/1.1/ed2.js"(exports) {
    "use strict";
    /**
     * Character classes and associated utilities for the 2nd edition of XML 1.1.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CHAR = "-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}";
    exports.RESTRICTED_CHAR = "-\b\v\f-\x7F-\x84\x86-\x9F";
    exports.S = " 	\r\n";
    exports.NAME_START_CHAR = ":A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
    exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
    exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
    exports.RESTRICTED_CHAR_RE = new RegExp("^[" + exports.RESTRICTED_CHAR + "]$", "u");
    exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
    exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
    exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
    exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
    exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    exports.S_LIST = [SPACE, NL, CR, TAB];
    function isChar(c) {
      return c >= 1 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports.isChar = isChar;
    function isRestrictedChar(c) {
      return c >= 1 && c <= 8 || c === 11 || c === 12 || c >= 14 && c <= 31 || c >= 127 && c <= 132 || c >= 134 && c <= 159;
    }
    exports.isRestrictedChar = isRestrictedChar;
    function isCharAndNotRestricted(c) {
      return c === 9 || c === 10 || c === 13 || c > 31 && c < 127 || c === 133 || c > 159 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports.isCharAndNotRestricted = isCharAndNotRestricted;
    function isS(c) {
      return c === SPACE || c === NL || c === CR || c === TAB;
    }
    exports.isS = isS;
    function isNameStartChar(c) {
      return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports.isNameStartChar = isNameStartChar;
    function isNameChar(c) {
      return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
    }
    exports.isNameChar = isNameChar;
  }
});

// node_modules/xmlchars/xmlns/1.0/ed3.js
var require_ed3 = __commonJS({
  "node_modules/xmlchars/xmlns/1.0/ed3.js"(exports) {
    "use strict";
    /**
     * Character class utilities for XML NS 1.0 edition 3.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NC_NAME_START_CHAR = "A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
    exports.NC_NAME_CHAR = "-" + exports.NC_NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
    exports.NC_NAME_START_CHAR_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "]$", "u");
    exports.NC_NAME_CHAR_RE = new RegExp("^[" + exports.NC_NAME_CHAR + "]$", "u");
    exports.NC_NAME_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "][" + exports.NC_NAME_CHAR + "]*$", "u");
    function isNCNameStartChar(c) {
      return c >= 65 && c <= 90 || c === 95 || c >= 97 && c <= 122 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8204 && c <= 8205 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports.isNCNameStartChar = isNCNameStartChar;
    function isNCNameChar(c) {
      return isNCNameStartChar(c) || (c === 45 || c === 46 || c >= 48 && c <= 57 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256);
    }
    exports.isNCNameChar = isNCNameChar;
  }
});

// node_modules/saxes/saxes.js
var require_saxes = __commonJS({
  "node_modules/saxes/saxes.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SaxesParser = exports.EVENTS = void 0;
    var ed5 = require_ed5();
    var ed2 = require_ed2();
    var NSed3 = require_ed3();
    var isS = ed5.isS;
    var isChar10 = ed5.isChar;
    var isNameStartChar = ed5.isNameStartChar;
    var isNameChar = ed5.isNameChar;
    var S_LIST = ed5.S_LIST;
    var NAME_RE = ed5.NAME_RE;
    var isChar11 = ed2.isChar;
    var isNCNameStartChar = NSed3.isNCNameStartChar;
    var isNCNameChar = NSed3.isNCNameChar;
    var NC_NAME_RE = NSed3.NC_NAME_RE;
    var XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
    var XMLNS_NAMESPACE = "http://www.w3.org/2000/xmlns/";
    var rootNS = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
      __proto__: null,
      xml: XML_NAMESPACE,
      xmlns: XMLNS_NAMESPACE
    };
    var XML_ENTITIES = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
      __proto__: null,
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    };
    var EOC = -1;
    var NL_LIKE = -2;
    var S_BEGIN = 0;
    var S_BEGIN_WHITESPACE = 1;
    var S_DOCTYPE = 2;
    var S_DOCTYPE_QUOTE = 3;
    var S_DTD = 4;
    var S_DTD_QUOTED = 5;
    var S_DTD_OPEN_WAKA = 6;
    var S_DTD_OPEN_WAKA_BANG = 7;
    var S_DTD_COMMENT = 8;
    var S_DTD_COMMENT_ENDING = 9;
    var S_DTD_COMMENT_ENDED = 10;
    var S_DTD_PI = 11;
    var S_DTD_PI_ENDING = 12;
    var S_TEXT = 13;
    var S_ENTITY = 14;
    var S_OPEN_WAKA = 15;
    var S_OPEN_WAKA_BANG = 16;
    var S_COMMENT = 17;
    var S_COMMENT_ENDING = 18;
    var S_COMMENT_ENDED = 19;
    var S_CDATA = 20;
    var S_CDATA_ENDING = 21;
    var S_CDATA_ENDING_2 = 22;
    var S_PI_FIRST_CHAR = 23;
    var S_PI_REST = 24;
    var S_PI_BODY = 25;
    var S_PI_ENDING = 26;
    var S_XML_DECL_NAME_START = 27;
    var S_XML_DECL_NAME = 28;
    var S_XML_DECL_EQ = 29;
    var S_XML_DECL_VALUE_START = 30;
    var S_XML_DECL_VALUE = 31;
    var S_XML_DECL_SEPARATOR = 32;
    var S_XML_DECL_ENDING = 33;
    var S_OPEN_TAG = 34;
    var S_OPEN_TAG_SLASH = 35;
    var S_ATTRIB = 36;
    var S_ATTRIB_NAME = 37;
    var S_ATTRIB_NAME_SAW_WHITE = 38;
    var S_ATTRIB_VALUE = 39;
    var S_ATTRIB_VALUE_QUOTED = 40;
    var S_ATTRIB_VALUE_CLOSED = 41;
    var S_ATTRIB_VALUE_UNQUOTED = 42;
    var S_CLOSE_TAG = 43;
    var S_CLOSE_TAG_SAW_WHITE = 44;
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    var BANG = 33;
    var DQUOTE = 34;
    var AMP = 38;
    var SQUOTE = 39;
    var MINUS = 45;
    var FORWARD_SLASH = 47;
    var SEMICOLON = 59;
    var LESS = 60;
    var EQUAL = 61;
    var GREATER = 62;
    var QUESTION = 63;
    var OPEN_BRACKET = 91;
    var CLOSE_BRACKET = 93;
    var NEL = 133;
    var LS = 8232;
    var isQuote = (c) => c === DQUOTE || c === SQUOTE;
    var QUOTES = [DQUOTE, SQUOTE];
    var DOCTYPE_TERMINATOR = [...QUOTES, OPEN_BRACKET, GREATER];
    var DTD_TERMINATOR = [...QUOTES, LESS, CLOSE_BRACKET];
    var XML_DECL_NAME_TERMINATOR = [EQUAL, QUESTION, ...S_LIST];
    var ATTRIB_VALUE_UNQUOTED_TERMINATOR = [...S_LIST, GREATER, AMP, LESS];
    function nsPairCheck(parser, prefix, uri) {
      switch (prefix) {
        case "xml":
          if (uri !== XML_NAMESPACE) {
            parser.fail(`xml prefix must be bound to ${XML_NAMESPACE}.`);
          }
          break;
        case "xmlns":
          if (uri !== XMLNS_NAMESPACE) {
            parser.fail(`xmlns prefix must be bound to ${XMLNS_NAMESPACE}.`);
          }
          break;
        default:
      }
      switch (uri) {
        case XMLNS_NAMESPACE:
          parser.fail(prefix === "" ? `the default namespace may not be set to ${uri}.` : `may not assign a prefix (even "xmlns") to the URI ${XMLNS_NAMESPACE}.`);
          break;
        case XML_NAMESPACE:
          switch (prefix) {
            case "xml":
              break;
            case "":
              parser.fail(`the default namespace may not be set to ${uri}.`);
              break;
            default:
              parser.fail("may not assign the xml namespace to another prefix.");
          }
          break;
        default:
      }
    }
    function nsMappingCheck(parser, mapping) {
      for (const local of Object.keys(mapping)) {
        nsPairCheck(parser, local, mapping[local]);
      }
    }
    var isNCName = (name) => NC_NAME_RE.test(name);
    var isName = (name) => NAME_RE.test(name);
    var FORBIDDEN_START = 0;
    var FORBIDDEN_BRACKET = 1;
    var FORBIDDEN_BRACKET_BRACKET = 2;
    exports.EVENTS = [
      "xmldecl",
      "text",
      "processinginstruction",
      "doctype",
      "comment",
      "opentagstart",
      "attribute",
      "opentag",
      "closetag",
      "cdata",
      "error",
      "end",
      "ready"
    ];
    var EVENT_NAME_TO_HANDLER_NAME = {
      xmldecl: "xmldeclHandler",
      text: "textHandler",
      processinginstruction: "piHandler",
      doctype: "doctypeHandler",
      comment: "commentHandler",
      opentagstart: "openTagStartHandler",
      attribute: "attributeHandler",
      opentag: "openTagHandler",
      closetag: "closeTagHandler",
      cdata: "cdataHandler",
      error: "errorHandler",
      end: "endHandler",
      ready: "readyHandler"
    };
    var SaxesParser2 = class {
      /**
       * @param opt The parser options.
       */
      constructor(opt) {
        this.opt = opt !== null && opt !== void 0 ? opt : {};
        this.fragmentOpt = !!this.opt.fragment;
        const xmlnsOpt = this.xmlnsOpt = !!this.opt.xmlns;
        this.trackPosition = this.opt.position !== false;
        this.fileName = this.opt.fileName;
        if (xmlnsOpt) {
          this.nameStartCheck = isNCNameStartChar;
          this.nameCheck = isNCNameChar;
          this.isName = isNCName;
          this.processAttribs = this.processAttribsNS;
          this.pushAttrib = this.pushAttribNS;
          this.ns = Object.assign({ __proto__: null }, rootNS);
          const additional = this.opt.additionalNamespaces;
          if (additional != null) {
            nsMappingCheck(this, additional);
            Object.assign(this.ns, additional);
          }
        } else {
          this.nameStartCheck = isNameStartChar;
          this.nameCheck = isNameChar;
          this.isName = isName;
          this.processAttribs = this.processAttribsPlain;
          this.pushAttrib = this.pushAttribPlain;
        }
        this.stateTable = [
          /* eslint-disable @typescript-eslint/unbound-method */
          this.sBegin,
          this.sBeginWhitespace,
          this.sDoctype,
          this.sDoctypeQuote,
          this.sDTD,
          this.sDTDQuoted,
          this.sDTDOpenWaka,
          this.sDTDOpenWakaBang,
          this.sDTDComment,
          this.sDTDCommentEnding,
          this.sDTDCommentEnded,
          this.sDTDPI,
          this.sDTDPIEnding,
          this.sText,
          this.sEntity,
          this.sOpenWaka,
          this.sOpenWakaBang,
          this.sComment,
          this.sCommentEnding,
          this.sCommentEnded,
          this.sCData,
          this.sCDataEnding,
          this.sCDataEnding2,
          this.sPIFirstChar,
          this.sPIRest,
          this.sPIBody,
          this.sPIEnding,
          this.sXMLDeclNameStart,
          this.sXMLDeclName,
          this.sXMLDeclEq,
          this.sXMLDeclValueStart,
          this.sXMLDeclValue,
          this.sXMLDeclSeparator,
          this.sXMLDeclEnding,
          this.sOpenTag,
          this.sOpenTagSlash,
          this.sAttrib,
          this.sAttribName,
          this.sAttribNameSawWhite,
          this.sAttribValue,
          this.sAttribValueQuoted,
          this.sAttribValueClosed,
          this.sAttribValueUnquoted,
          this.sCloseTag,
          this.sCloseTagSawWhite
          /* eslint-enable @typescript-eslint/unbound-method */
        ];
        this._init();
      }
      /**
       * Indicates whether or not the parser is closed. If ``true``, wait for
       * the ``ready`` event to write again.
       */
      get closed() {
        return this._closed;
      }
      _init() {
        var _a;
        this.openWakaBang = "";
        this.text = "";
        this.name = "";
        this.piTarget = "";
        this.entity = "";
        this.q = null;
        this.tags = [];
        this.tag = null;
        this.topNS = null;
        this.chunk = "";
        this.chunkPosition = 0;
        this.i = 0;
        this.prevI = 0;
        this.carriedFromPrevious = void 0;
        this.forbiddenState = FORBIDDEN_START;
        this.attribList = [];
        const { fragmentOpt } = this;
        this.state = fragmentOpt ? S_TEXT : S_BEGIN;
        this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = fragmentOpt;
        this.xmlDeclPossible = !fragmentOpt;
        this.xmlDeclExpects = ["version"];
        this.entityReturnState = void 0;
        let { defaultXMLVersion } = this.opt;
        if (defaultXMLVersion === void 0) {
          if (this.opt.forceXMLVersion === true) {
            throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
          }
          defaultXMLVersion = "1.0";
        }
        this.setXMLVersion(defaultXMLVersion);
        this.positionAtNewLine = 0;
        this.doctype = false;
        this._closed = false;
        this.xmlDecl = {
          version: void 0,
          encoding: void 0,
          standalone: void 0
        };
        this.line = 1;
        this.column = 0;
        this.ENTITIES = Object.create(XML_ENTITIES);
        (_a = this.readyHandler) === null || _a === void 0 ? void 0 : _a.call(this);
      }
      /**
       * The stream position the parser is currently looking at. This field is
       * zero-based.
       *
       * This field is not based on counting Unicode characters but is to be
       * interpreted as a plain index into a JavaScript string.
       */
      get position() {
        return this.chunkPosition + this.i;
      }
      /**
       * The column number of the next character to be read by the parser.  *
       * This field is zero-based. (The first column in a line is 0.)
       *
       * This field reports the index at which the next character would be in the
       * line if the line were represented as a JavaScript string.  Note that this
       * *can* be different to a count based on the number of *Unicode characters*
       * due to how JavaScript handles astral plane characters.
       *
       * See [[column]] for a number that corresponds to a count of Unicode
       * characters.
       */
      get columnIndex() {
        return this.position - this.positionAtNewLine;
      }
      /**
       * Set an event listener on an event. The parser supports one handler per
       * event type. If you try to set an event handler over an existing handler,
       * the old handler is silently overwritten.
       *
       * @param name The event to listen to.
       *
       * @param handler The handler to set.
       */
      on(name, handler) {
        this[EVENT_NAME_TO_HANDLER_NAME[name]] = handler;
      }
      /**
       * Unset an event handler.
       *
       * @parma name The event to stop listening to.
       */
      off(name) {
        this[EVENT_NAME_TO_HANDLER_NAME[name]] = void 0;
      }
      /**
       * Make an error object. The error object will have a message that contains
       * the ``fileName`` option passed at the creation of the parser. If position
       * tracking was turned on, it will also have line and column number
       * information.
       *
       * @param message The message describing the error to report.
       *
       * @returns An error object with a properly formatted message.
       */
      makeError(message) {
        var _a;
        let msg = (_a = this.fileName) !== null && _a !== void 0 ? _a : "";
        if (this.trackPosition) {
          if (msg.length > 0) {
            msg += ":";
          }
          msg += `${this.line}:${this.column}`;
        }
        if (msg.length > 0) {
          msg += ": ";
        }
        return new Error(msg + message);
      }
      /**
       * Report a parsing error. This method is made public so that client code may
       * check for issues that are outside the scope of this project and can report
       * errors.
       *
       * @param message The error to report.
       *
       * @returns this
       */
      fail(message) {
        const err = this.makeError(message);
        const handler = this.errorHandler;
        if (handler === void 0) {
          throw err;
        } else {
          handler(err);
        }
        return this;
      }
      /**
       * Write a XML data to the parser.
       *
       * @param chunk The XML data to write.
       *
       * @returns this
       */
      // We do need object for the type here. Yes, it often causes problems
      // but not in this case.
      write(chunk) {
        if (this.closed) {
          return this.fail("cannot write after close; assign an onready handler.");
        }
        let end = false;
        if (chunk === null) {
          end = true;
          chunk = "";
        } else if (typeof chunk === "object") {
          chunk = chunk.toString();
        }
        if (this.carriedFromPrevious !== void 0) {
          chunk = `${this.carriedFromPrevious}${chunk}`;
          this.carriedFromPrevious = void 0;
        }
        let limit = chunk.length;
        const lastCode = chunk.charCodeAt(limit - 1);
        if (!end && // A trailing CR or surrogate must be carried over to the next
        // chunk.
        (lastCode === CR || lastCode >= 55296 && lastCode <= 56319)) {
          this.carriedFromPrevious = chunk[limit - 1];
          limit--;
          chunk = chunk.slice(0, limit);
        }
        const { stateTable } = this;
        this.chunk = chunk;
        this.i = 0;
        while (this.i < limit) {
          stateTable[this.state].call(this);
        }
        this.chunkPosition += limit;
        return end ? this.end() : this;
      }
      /**
       * Close the current stream. Perform final well-formedness checks and reset
       * the parser tstate.
       *
       * @returns this
       */
      close() {
        return this.write(null);
      }
      /**
       * Get a single code point out of the current chunk. This updates the current
       * position if we do position tracking.
       *
       * This is the algorithm to use for XML 1.0.
       *
       * @returns The character read.
       */
      getCode10() {
        const { chunk, i } = this;
        this.prevI = i;
        this.i = i + 1;
        if (i >= chunk.length) {
          return EOC;
        }
        const code2 = chunk.charCodeAt(i);
        this.column++;
        if (code2 < 55296) {
          if (code2 >= SPACE || code2 === TAB) {
            return code2;
          }
          switch (code2) {
            case NL:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL;
            case CR:
              if (chunk.charCodeAt(i + 1) === NL) {
                this.i = i + 2;
              }
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL_LIKE;
            default:
              this.fail("disallowed character.");
              return code2;
          }
        }
        if (code2 > 56319) {
          if (!(code2 >= 57344 && code2 <= 65533)) {
            this.fail("disallowed character.");
          }
          return code2;
        }
        const final = 65536 + (code2 - 55296) * 1024 + (chunk.charCodeAt(i + 1) - 56320);
        this.i = i + 2;
        if (final > 1114111) {
          this.fail("disallowed character.");
        }
        return final;
      }
      /**
       * Get a single code point out of the current chunk. This updates the current
       * position if we do position tracking.
       *
       * This is the algorithm to use for XML 1.1.
       *
       * @returns {number} The character read.
       */
      getCode11() {
        const { chunk, i } = this;
        this.prevI = i;
        this.i = i + 1;
        if (i >= chunk.length) {
          return EOC;
        }
        const code2 = chunk.charCodeAt(i);
        this.column++;
        if (code2 < 55296) {
          if (code2 > 31 && code2 < 127 || code2 > 159 && code2 !== LS || code2 === TAB) {
            return code2;
          }
          switch (code2) {
            case NL:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL;
            case CR: {
              const next = chunk.charCodeAt(i + 1);
              if (next === NL || next === NEL) {
                this.i = i + 2;
              }
            }
            /* yes, fall through */
            case NEL:
            // 0x85
            case LS:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL_LIKE;
            default:
              this.fail("disallowed character.");
              return code2;
          }
        }
        if (code2 > 56319) {
          if (!(code2 >= 57344 && code2 <= 65533)) {
            this.fail("disallowed character.");
          }
          return code2;
        }
        const final = 65536 + (code2 - 55296) * 1024 + (chunk.charCodeAt(i + 1) - 56320);
        this.i = i + 2;
        if (final > 1114111) {
          this.fail("disallowed character.");
        }
        return final;
      }
      /**
       * Like ``getCode`` but with the return value normalized so that ``NL`` is
       * returned for ``NL_LIKE``.
       */
      getCodeNorm() {
        const c = this.getCode();
        return c === NL_LIKE ? NL : c;
      }
      unget() {
        this.i = this.prevI;
        this.column--;
      }
      /**
       * Capture characters into a buffer until encountering one of a set of
       * characters.
       *
       * @param chars An array of codepoints. Encountering a character in the array
       * ends the capture. (``chars`` may safely contain ``NL``.)
       *
       * @return The character code that made the capture end, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      captureTo(chars) {
        let { i: start } = this;
        const { chunk } = this;
        while (true) {
          const c = this.getCode();
          const isNLLike = c === NL_LIKE;
          const final = isNLLike ? NL : c;
          if (final === EOC || chars.includes(final)) {
            this.text += chunk.slice(start, this.prevI);
            return final;
          }
          if (isNLLike) {
            this.text += `${chunk.slice(start, this.prevI)}
`;
            start = this.i;
          }
        }
      }
      /**
       * Capture characters into a buffer until encountering a character.
       *
       * @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
       * CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
       *
       * @return ``true`` if we ran into the character. Otherwise, we ran into the
       * end of the current chunk.
       */
      captureToChar(char) {
        let { i: start } = this;
        const { chunk } = this;
        while (true) {
          let c = this.getCode();
          switch (c) {
            case NL_LIKE:
              this.text += `${chunk.slice(start, this.prevI)}
`;
              start = this.i;
              c = NL;
              break;
            case EOC:
              this.text += chunk.slice(start);
              return false;
            default:
          }
          if (c === char) {
            this.text += chunk.slice(start, this.prevI);
            return true;
          }
        }
      }
      /**
       * Capture characters that satisfy ``isNameChar`` into the ``name`` field of
       * this parser.
       *
       * @return The character code that made the test fail, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      captureNameChars() {
        const { chunk, i: start } = this;
        while (true) {
          const c = this.getCode();
          if (c === EOC) {
            this.name += chunk.slice(start);
            return EOC;
          }
          if (!isNameChar(c)) {
            this.name += chunk.slice(start, this.prevI);
            return c === NL_LIKE ? NL : c;
          }
        }
      }
      /**
       * Skip white spaces.
       *
       * @return The character that ended the skip, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      skipSpaces() {
        while (true) {
          const c = this.getCodeNorm();
          if (c === EOC || !isS(c)) {
            return c;
          }
        }
      }
      setXMLVersion(version) {
        this.currentXMLVersion = version;
        if (version === "1.0") {
          this.isChar = isChar10;
          this.getCode = this.getCode10;
        } else {
          this.isChar = isChar11;
          this.getCode = this.getCode11;
        }
      }
      // STATE ENGINE METHODS
      // This needs to be a state separate from S_BEGIN_WHITESPACE because we want
      // to be sure never to come back to this state later.
      sBegin() {
        if (this.chunk.charCodeAt(0) === 65279) {
          this.i++;
          this.column++;
        }
        this.state = S_BEGIN_WHITESPACE;
      }
      sBeginWhitespace() {
        const iBefore = this.i;
        const c = this.skipSpaces();
        if (this.prevI !== iBefore) {
          this.xmlDeclPossible = false;
        }
        switch (c) {
          case LESS:
            this.state = S_OPEN_WAKA;
            if (this.text.length !== 0) {
              throw new Error("no-empty text at start");
            }
            break;
          case EOC:
            break;
          default:
            this.unget();
            this.state = S_TEXT;
            this.xmlDeclPossible = false;
        }
      }
      sDoctype() {
        var _a;
        const c = this.captureTo(DOCTYPE_TERMINATOR);
        switch (c) {
          case GREATER: {
            (_a = this.doctypeHandler) === null || _a === void 0 ? void 0 : _a.call(this, this.text);
            this.text = "";
            this.state = S_TEXT;
            this.doctype = true;
            break;
          }
          case EOC:
            break;
          default:
            this.text += String.fromCodePoint(c);
            if (c === OPEN_BRACKET) {
              this.state = S_DTD;
            } else if (isQuote(c)) {
              this.state = S_DOCTYPE_QUOTE;
              this.q = c;
            }
        }
      }
      sDoctypeQuote() {
        const q = this.q;
        if (this.captureToChar(q)) {
          this.text += String.fromCodePoint(q);
          this.q = null;
          this.state = S_DOCTYPE;
        }
      }
      sDTD() {
        const c = this.captureTo(DTD_TERMINATOR);
        if (c === EOC) {
          return;
        }
        this.text += String.fromCodePoint(c);
        if (c === CLOSE_BRACKET) {
          this.state = S_DOCTYPE;
        } else if (c === LESS) {
          this.state = S_DTD_OPEN_WAKA;
        } else if (isQuote(c)) {
          this.state = S_DTD_QUOTED;
          this.q = c;
        }
      }
      sDTDQuoted() {
        const q = this.q;
        if (this.captureToChar(q)) {
          this.text += String.fromCodePoint(q);
          this.state = S_DTD;
          this.q = null;
        }
      }
      sDTDOpenWaka() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        switch (c) {
          case BANG:
            this.state = S_DTD_OPEN_WAKA_BANG;
            this.openWakaBang = "";
            break;
          case QUESTION:
            this.state = S_DTD_PI;
            break;
          default:
            this.state = S_DTD;
        }
      }
      sDTDOpenWakaBang() {
        const char = String.fromCodePoint(this.getCodeNorm());
        const owb = this.openWakaBang += char;
        this.text += char;
        if (owb !== "-") {
          this.state = owb === "--" ? S_DTD_COMMENT : S_DTD;
          this.openWakaBang = "";
        }
      }
      sDTDComment() {
        if (this.captureToChar(MINUS)) {
          this.text += "-";
          this.state = S_DTD_COMMENT_ENDING;
        }
      }
      sDTDCommentEnding() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        this.state = c === MINUS ? S_DTD_COMMENT_ENDED : S_DTD_COMMENT;
      }
      sDTDCommentEnded() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        if (c === GREATER) {
          this.state = S_DTD;
        } else {
          this.fail("malformed comment.");
          this.state = S_DTD_COMMENT;
        }
      }
      sDTDPI() {
        if (this.captureToChar(QUESTION)) {
          this.text += "?";
          this.state = S_DTD_PI_ENDING;
        }
      }
      sDTDPIEnding() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        if (c === GREATER) {
          this.state = S_DTD;
        }
      }
      sText() {
        if (this.tags.length !== 0) {
          this.handleTextInRoot();
        } else {
          this.handleTextOutsideRoot();
        }
      }
      sEntity() {
        let { i: start } = this;
        const { chunk } = this;
        loop:
          while (true) {
            switch (this.getCode()) {
              case NL_LIKE:
                this.entity += `${chunk.slice(start, this.prevI)}
`;
                start = this.i;
                break;
              case SEMICOLON: {
                const { entityReturnState } = this;
                const entity = this.entity + chunk.slice(start, this.prevI);
                this.state = entityReturnState;
                let parsed;
                if (entity === "") {
                  this.fail("empty entity name.");
                  parsed = "&;";
                } else {
                  parsed = this.parseEntity(entity);
                  this.entity = "";
                }
                if (entityReturnState !== S_TEXT || this.textHandler !== void 0) {
                  this.text += parsed;
                }
                break loop;
              }
              case EOC:
                this.entity += chunk.slice(start);
                break loop;
              default:
            }
          }
      }
      sOpenWaka() {
        const c = this.getCode();
        if (isNameStartChar(c)) {
          this.state = S_OPEN_TAG;
          this.unget();
          this.xmlDeclPossible = false;
        } else {
          switch (c) {
            case FORWARD_SLASH:
              this.state = S_CLOSE_TAG;
              this.xmlDeclPossible = false;
              break;
            case BANG:
              this.state = S_OPEN_WAKA_BANG;
              this.openWakaBang = "";
              this.xmlDeclPossible = false;
              break;
            case QUESTION:
              this.state = S_PI_FIRST_CHAR;
              break;
            default:
              this.fail("disallowed character in tag name");
              this.state = S_TEXT;
              this.xmlDeclPossible = false;
          }
        }
      }
      sOpenWakaBang() {
        this.openWakaBang += String.fromCodePoint(this.getCodeNorm());
        switch (this.openWakaBang) {
          case "[CDATA[":
            if (!this.sawRoot && !this.reportedTextBeforeRoot) {
              this.fail("text data outside of root node.");
              this.reportedTextBeforeRoot = true;
            }
            if (this.closedRoot && !this.reportedTextAfterRoot) {
              this.fail("text data outside of root node.");
              this.reportedTextAfterRoot = true;
            }
            this.state = S_CDATA;
            this.openWakaBang = "";
            break;
          case "--":
            this.state = S_COMMENT;
            this.openWakaBang = "";
            break;
          case "DOCTYPE":
            this.state = S_DOCTYPE;
            if (this.doctype || this.sawRoot) {
              this.fail("inappropriately located doctype declaration.");
            }
            this.openWakaBang = "";
            break;
          default:
            if (this.openWakaBang.length >= 7) {
              this.fail("incorrect syntax.");
            }
        }
      }
      sComment() {
        if (this.captureToChar(MINUS)) {
          this.state = S_COMMENT_ENDING;
        }
      }
      sCommentEnding() {
        var _a;
        const c = this.getCodeNorm();
        if (c === MINUS) {
          this.state = S_COMMENT_ENDED;
          (_a = this.commentHandler) === null || _a === void 0 ? void 0 : _a.call(this, this.text);
          this.text = "";
        } else {
          this.text += `-${String.fromCodePoint(c)}`;
          this.state = S_COMMENT;
        }
      }
      sCommentEnded() {
        const c = this.getCodeNorm();
        if (c !== GREATER) {
          this.fail("malformed comment.");
          this.text += `--${String.fromCodePoint(c)}`;
          this.state = S_COMMENT;
        } else {
          this.state = S_TEXT;
        }
      }
      sCData() {
        if (this.captureToChar(CLOSE_BRACKET)) {
          this.state = S_CDATA_ENDING;
        }
      }
      sCDataEnding() {
        const c = this.getCodeNorm();
        if (c === CLOSE_BRACKET) {
          this.state = S_CDATA_ENDING_2;
        } else {
          this.text += `]${String.fromCodePoint(c)}`;
          this.state = S_CDATA;
        }
      }
      sCDataEnding2() {
        var _a;
        const c = this.getCodeNorm();
        switch (c) {
          case GREATER: {
            (_a = this.cdataHandler) === null || _a === void 0 ? void 0 : _a.call(this, this.text);
            this.text = "";
            this.state = S_TEXT;
            break;
          }
          case CLOSE_BRACKET:
            this.text += "]";
            break;
          default:
            this.text += `]]${String.fromCodePoint(c)}`;
            this.state = S_CDATA;
        }
      }
      // We need this separate state to check the first character fo the pi target
      // with this.nameStartCheck which allows less characters than this.nameCheck.
      sPIFirstChar() {
        const c = this.getCodeNorm();
        if (this.nameStartCheck(c)) {
          this.piTarget += String.fromCodePoint(c);
          this.state = S_PI_REST;
        } else if (c === QUESTION || isS(c)) {
          this.fail("processing instruction without a target.");
          this.state = c === QUESTION ? S_PI_ENDING : S_PI_BODY;
        } else {
          this.fail("disallowed character in processing instruction name.");
          this.piTarget += String.fromCodePoint(c);
          this.state = S_PI_REST;
        }
      }
      sPIRest() {
        const { chunk, i: start } = this;
        while (true) {
          const c = this.getCodeNorm();
          if (c === EOC) {
            this.piTarget += chunk.slice(start);
            return;
          }
          if (!this.nameCheck(c)) {
            this.piTarget += chunk.slice(start, this.prevI);
            const isQuestion = c === QUESTION;
            if (isQuestion || isS(c)) {
              if (this.piTarget === "xml") {
                if (!this.xmlDeclPossible) {
                  this.fail("an XML declaration must be at the start of the document.");
                }
                this.state = isQuestion ? S_XML_DECL_ENDING : S_XML_DECL_NAME_START;
              } else {
                this.state = isQuestion ? S_PI_ENDING : S_PI_BODY;
              }
            } else {
              this.fail("disallowed character in processing instruction name.");
              this.piTarget += String.fromCodePoint(c);
            }
            break;
          }
        }
      }
      sPIBody() {
        if (this.text.length === 0) {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_PI_ENDING;
          } else if (!isS(c)) {
            this.text = String.fromCodePoint(c);
          }
        } else if (this.captureToChar(QUESTION)) {
          this.state = S_PI_ENDING;
        }
      }
      sPIEnding() {
        var _a;
        const c = this.getCodeNorm();
        if (c === GREATER) {
          const { piTarget } = this;
          if (piTarget.toLowerCase() === "xml") {
            this.fail("the XML declaration must appear at the start of the document.");
          }
          (_a = this.piHandler) === null || _a === void 0 ? void 0 : _a.call(this, {
            target: piTarget,
            body: this.text
          });
          this.piTarget = this.text = "";
          this.state = S_TEXT;
        } else if (c === QUESTION) {
          this.text += "?";
        } else {
          this.text += `?${String.fromCodePoint(c)}`;
          this.state = S_PI_BODY;
        }
        this.xmlDeclPossible = false;
      }
      sXMLDeclNameStart() {
        const c = this.skipSpaces();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          return;
        }
        if (c !== EOC) {
          this.state = S_XML_DECL_NAME;
          this.name = String.fromCodePoint(c);
        }
      }
      sXMLDeclName() {
        const c = this.captureTo(XML_DECL_NAME_TERMINATOR);
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.name += this.text;
          this.text = "";
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (!(isS(c) || c === EQUAL)) {
          return;
        }
        this.name += this.text;
        this.text = "";
        if (!this.xmlDeclExpects.includes(this.name)) {
          switch (this.name.length) {
            case 0:
              this.fail("did not expect any more name/value pairs.");
              break;
            case 1:
              this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
              break;
            default:
              this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
          }
        }
        this.state = c === EQUAL ? S_XML_DECL_VALUE_START : S_XML_DECL_EQ;
      }
      sXMLDeclEq() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (isS(c)) {
          return;
        }
        if (c !== EQUAL) {
          this.fail("value required.");
        }
        this.state = S_XML_DECL_VALUE_START;
      }
      sXMLDeclValueStart() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (isS(c)) {
          return;
        }
        if (!isQuote(c)) {
          this.fail("value must be quoted.");
          this.q = SPACE;
        } else {
          this.q = c;
        }
        this.state = S_XML_DECL_VALUE;
      }
      sXMLDeclValue() {
        const c = this.captureTo([this.q, QUESTION]);
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.text = "";
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (c === EOC) {
          return;
        }
        const value = this.text;
        this.text = "";
        switch (this.name) {
          case "version": {
            this.xmlDeclExpects = ["encoding", "standalone"];
            const version = value;
            this.xmlDecl.version = version;
            if (!/^1\.[0-9]+$/.test(version)) {
              this.fail("version number must match /^1\\.[0-9]+$/.");
            } else if (!this.opt.forceXMLVersion) {
              this.setXMLVersion(version);
            }
            break;
          }
          case "encoding":
            if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(value)) {
              this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/.");
            }
            this.xmlDeclExpects = ["standalone"];
            this.xmlDecl.encoding = value;
            break;
          case "standalone":
            if (value !== "yes" && value !== "no") {
              this.fail('standalone value must match "yes" or "no".');
            }
            this.xmlDeclExpects = [];
            this.xmlDecl.standalone = value;
            break;
          default:
        }
        this.name = "";
        this.state = S_XML_DECL_SEPARATOR;
      }
      sXMLDeclSeparator() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          return;
        }
        if (!isS(c)) {
          this.fail("whitespace required.");
          this.unget();
        }
        this.state = S_XML_DECL_NAME_START;
      }
      sXMLDeclEnding() {
        var _a;
        const c = this.getCodeNorm();
        if (c === GREATER) {
          if (this.piTarget !== "xml") {
            this.fail("processing instructions are not allowed before root.");
          } else if (this.name !== "version" && this.xmlDeclExpects.includes("version")) {
            this.fail("XML declaration must contain a version.");
          }
          (_a = this.xmldeclHandler) === null || _a === void 0 ? void 0 : _a.call(this, this.xmlDecl);
          this.name = "";
          this.piTarget = this.text = "";
          this.state = S_TEXT;
        } else {
          this.fail("The character ? is disallowed anywhere in XML declarations.");
        }
        this.xmlDeclPossible = false;
      }
      sOpenTag() {
        var _a;
        const c = this.captureNameChars();
        if (c === EOC) {
          return;
        }
        const tag2 = this.tag = {
          name: this.name,
          attributes: /* @__PURE__ */ Object.create(null)
        };
        this.name = "";
        if (this.xmlnsOpt) {
          this.topNS = tag2.ns = /* @__PURE__ */ Object.create(null);
        }
        (_a = this.openTagStartHandler) === null || _a === void 0 ? void 0 : _a.call(this, tag2);
        this.sawRoot = true;
        if (!this.fragmentOpt && this.closedRoot) {
          this.fail("documents may contain only one root.");
        }
        switch (c) {
          case GREATER:
            this.openTag();
            break;
          case FORWARD_SLASH:
            this.state = S_OPEN_TAG_SLASH;
            break;
          default:
            if (!isS(c)) {
              this.fail("disallowed character in tag name.");
            }
            this.state = S_ATTRIB;
        }
      }
      sOpenTagSlash() {
        if (this.getCode() === GREATER) {
          this.openSelfClosingTag();
        } else {
          this.fail("forward-slash in opening tag not followed by >.");
          this.state = S_ATTRIB;
        }
      }
      sAttrib() {
        const c = this.skipSpaces();
        if (c === EOC) {
          return;
        }
        if (isNameStartChar(c)) {
          this.unget();
          this.state = S_ATTRIB_NAME;
        } else if (c === GREATER) {
          this.openTag();
        } else if (c === FORWARD_SLASH) {
          this.state = S_OPEN_TAG_SLASH;
        } else {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribName() {
        const c = this.captureNameChars();
        if (c === EQUAL) {
          this.state = S_ATTRIB_VALUE;
        } else if (isS(c)) {
          this.state = S_ATTRIB_NAME_SAW_WHITE;
        } else if (c === GREATER) {
          this.fail("attribute without value.");
          this.pushAttrib(this.name, this.name);
          this.name = this.text = "";
          this.openTag();
        } else if (c !== EOC) {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribNameSawWhite() {
        const c = this.skipSpaces();
        switch (c) {
          case EOC:
            return;
          case EQUAL:
            this.state = S_ATTRIB_VALUE;
            break;
          default:
            this.fail("attribute without value.");
            this.text = "";
            this.name = "";
            if (c === GREATER) {
              this.openTag();
            } else if (isNameStartChar(c)) {
              this.unget();
              this.state = S_ATTRIB_NAME;
            } else {
              this.fail("disallowed character in attribute name.");
              this.state = S_ATTRIB;
            }
        }
      }
      sAttribValue() {
        const c = this.getCodeNorm();
        if (isQuote(c)) {
          this.q = c;
          this.state = S_ATTRIB_VALUE_QUOTED;
        } else if (!isS(c)) {
          this.fail("unquoted attribute value.");
          this.state = S_ATTRIB_VALUE_UNQUOTED;
          this.unget();
        }
      }
      sAttribValueQuoted() {
        const { q, chunk } = this;
        let { i: start } = this;
        while (true) {
          switch (this.getCode()) {
            case q:
              this.pushAttrib(this.name, this.text + chunk.slice(start, this.prevI));
              this.name = this.text = "";
              this.q = null;
              this.state = S_ATTRIB_VALUE_CLOSED;
              return;
            case AMP:
              this.text += chunk.slice(start, this.prevI);
              this.state = S_ENTITY;
              this.entityReturnState = S_ATTRIB_VALUE_QUOTED;
              return;
            case NL:
            case NL_LIKE:
            case TAB:
              this.text += `${chunk.slice(start, this.prevI)} `;
              start = this.i;
              break;
            case LESS:
              this.text += chunk.slice(start, this.prevI);
              this.fail("disallowed character.");
              return;
            case EOC:
              this.text += chunk.slice(start);
              return;
            default:
          }
        }
      }
      sAttribValueClosed() {
        const c = this.getCodeNorm();
        if (isS(c)) {
          this.state = S_ATTRIB;
        } else if (c === GREATER) {
          this.openTag();
        } else if (c === FORWARD_SLASH) {
          this.state = S_OPEN_TAG_SLASH;
        } else if (isNameStartChar(c)) {
          this.fail("no whitespace between attributes.");
          this.unget();
          this.state = S_ATTRIB_NAME;
        } else {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribValueUnquoted() {
        const c = this.captureTo(ATTRIB_VALUE_UNQUOTED_TERMINATOR);
        switch (c) {
          case AMP:
            this.state = S_ENTITY;
            this.entityReturnState = S_ATTRIB_VALUE_UNQUOTED;
            break;
          case LESS:
            this.fail("disallowed character.");
            break;
          case EOC:
            break;
          default:
            if (this.text.includes("]]>")) {
              this.fail('the string "]]>" is disallowed in char data.');
            }
            this.pushAttrib(this.name, this.text);
            this.name = this.text = "";
            if (c === GREATER) {
              this.openTag();
            } else {
              this.state = S_ATTRIB;
            }
        }
      }
      sCloseTag() {
        const c = this.captureNameChars();
        if (c === GREATER) {
          this.closeTag();
        } else if (isS(c)) {
          this.state = S_CLOSE_TAG_SAW_WHITE;
        } else if (c !== EOC) {
          this.fail("disallowed character in closing tag.");
        }
      }
      sCloseTagSawWhite() {
        switch (this.skipSpaces()) {
          case GREATER:
            this.closeTag();
            break;
          case EOC:
            break;
          default:
            this.fail("disallowed character in closing tag.");
        }
      }
      // END OF STATE ENGINE METHODS
      handleTextInRoot() {
        let { i: start, forbiddenState } = this;
        const { chunk, textHandler: handler } = this;
        scanLoop:
          while (true) {
            switch (this.getCode()) {
              case LESS: {
                this.state = S_OPEN_WAKA;
                if (handler !== void 0) {
                  const { text: text4 } = this;
                  const slice = chunk.slice(start, this.prevI);
                  if (text4.length !== 0) {
                    handler(text4 + slice);
                    this.text = "";
                  } else if (slice.length !== 0) {
                    handler(slice);
                  }
                }
                forbiddenState = FORBIDDEN_START;
                break scanLoop;
              }
              case AMP:
                this.state = S_ENTITY;
                this.entityReturnState = S_TEXT;
                if (handler !== void 0) {
                  this.text += chunk.slice(start, this.prevI);
                }
                forbiddenState = FORBIDDEN_START;
                break scanLoop;
              case CLOSE_BRACKET:
                switch (forbiddenState) {
                  case FORBIDDEN_START:
                    forbiddenState = FORBIDDEN_BRACKET;
                    break;
                  case FORBIDDEN_BRACKET:
                    forbiddenState = FORBIDDEN_BRACKET_BRACKET;
                    break;
                  case FORBIDDEN_BRACKET_BRACKET:
                    break;
                  default:
                    throw new Error("impossible state");
                }
                break;
              case GREATER:
                if (forbiddenState === FORBIDDEN_BRACKET_BRACKET) {
                  this.fail('the string "]]>" is disallowed in char data.');
                }
                forbiddenState = FORBIDDEN_START;
                break;
              case NL_LIKE:
                if (handler !== void 0) {
                  this.text += `${chunk.slice(start, this.prevI)}
`;
                }
                start = this.i;
                forbiddenState = FORBIDDEN_START;
                break;
              case EOC:
                if (handler !== void 0) {
                  this.text += chunk.slice(start);
                }
                break scanLoop;
              default:
                forbiddenState = FORBIDDEN_START;
            }
          }
        this.forbiddenState = forbiddenState;
      }
      handleTextOutsideRoot() {
        let { i: start } = this;
        const { chunk, textHandler: handler } = this;
        let nonSpace = false;
        outRootLoop:
          while (true) {
            const code2 = this.getCode();
            switch (code2) {
              case LESS: {
                this.state = S_OPEN_WAKA;
                if (handler !== void 0) {
                  const { text: text4 } = this;
                  const slice = chunk.slice(start, this.prevI);
                  if (text4.length !== 0) {
                    handler(text4 + slice);
                    this.text = "";
                  } else if (slice.length !== 0) {
                    handler(slice);
                  }
                }
                break outRootLoop;
              }
              case AMP:
                this.state = S_ENTITY;
                this.entityReturnState = S_TEXT;
                if (handler !== void 0) {
                  this.text += chunk.slice(start, this.prevI);
                }
                nonSpace = true;
                break outRootLoop;
              case NL_LIKE:
                if (handler !== void 0) {
                  this.text += `${chunk.slice(start, this.prevI)}
`;
                }
                start = this.i;
                break;
              case EOC:
                if (handler !== void 0) {
                  this.text += chunk.slice(start);
                }
                break outRootLoop;
              default:
                if (!isS(code2)) {
                  nonSpace = true;
                }
            }
          }
        if (!nonSpace) {
          return;
        }
        if (!this.sawRoot && !this.reportedTextBeforeRoot) {
          this.fail("text data outside of root node.");
          this.reportedTextBeforeRoot = true;
        }
        if (this.closedRoot && !this.reportedTextAfterRoot) {
          this.fail("text data outside of root node.");
          this.reportedTextAfterRoot = true;
        }
      }
      pushAttribNS(name, value) {
        var _a;
        const { prefix, local } = this.qname(name);
        const attr = { name, prefix, local, value };
        this.attribList.push(attr);
        (_a = this.attributeHandler) === null || _a === void 0 ? void 0 : _a.call(this, attr);
        if (prefix === "xmlns") {
          const trimmed = value.trim();
          if (this.currentXMLVersion === "1.0" && trimmed === "") {
            this.fail("invalid attempt to undefine prefix in XML 1.0");
          }
          this.topNS[local] = trimmed;
          nsPairCheck(this, local, trimmed);
        } else if (name === "xmlns") {
          const trimmed = value.trim();
          this.topNS[""] = trimmed;
          nsPairCheck(this, "", trimmed);
        }
      }
      pushAttribPlain(name, value) {
        var _a;
        const attr = { name, value };
        this.attribList.push(attr);
        (_a = this.attributeHandler) === null || _a === void 0 ? void 0 : _a.call(this, attr);
      }
      /**
       * End parsing. This performs final well-formedness checks and resets the
       * parser to a clean state.
       *
       * @returns this
       */
      end() {
        var _a, _b;
        if (!this.sawRoot) {
          this.fail("document must contain a root element.");
        }
        const { tags } = this;
        while (tags.length > 0) {
          const tag2 = tags.pop();
          this.fail(`unclosed tag: ${tag2.name}`);
        }
        if (this.state !== S_BEGIN && this.state !== S_TEXT) {
          this.fail("unexpected end.");
        }
        const { text: text4 } = this;
        if (text4.length !== 0) {
          (_a = this.textHandler) === null || _a === void 0 ? void 0 : _a.call(this, text4);
          this.text = "";
        }
        this._closed = true;
        (_b = this.endHandler) === null || _b === void 0 ? void 0 : _b.call(this);
        this._init();
        return this;
      }
      /**
       * Resolve a namespace prefix.
       *
       * @param prefix The prefix to resolve.
       *
       * @returns The namespace URI or ``undefined`` if the prefix is not defined.
       */
      resolve(prefix) {
        var _a, _b;
        let uri = this.topNS[prefix];
        if (uri !== void 0) {
          return uri;
        }
        const { tags } = this;
        for (let index2 = tags.length - 1; index2 >= 0; index2--) {
          uri = tags[index2].ns[prefix];
          if (uri !== void 0) {
            return uri;
          }
        }
        uri = this.ns[prefix];
        if (uri !== void 0) {
          return uri;
        }
        return (_b = (_a = this.opt).resolvePrefix) === null || _b === void 0 ? void 0 : _b.call(_a, prefix);
      }
      /**
       * Parse a qname into its prefix and local name parts.
       *
       * @param name The name to parse
       *
       * @returns
       */
      qname(name) {
        const colon = name.indexOf(":");
        if (colon === -1) {
          return { prefix: "", local: name };
        }
        const local = name.slice(colon + 1);
        const prefix = name.slice(0, colon);
        if (prefix === "" || local === "" || local.includes(":")) {
          this.fail(`malformed name: ${name}.`);
        }
        return { prefix, local };
      }
      processAttribsNS() {
        var _a;
        const { attribList } = this;
        const tag2 = this.tag;
        {
          const { prefix, local } = this.qname(tag2.name);
          tag2.prefix = prefix;
          tag2.local = local;
          const uri = tag2.uri = (_a = this.resolve(prefix)) !== null && _a !== void 0 ? _a : "";
          if (prefix !== "") {
            if (prefix === "xmlns") {
              this.fail('tags may not have "xmlns" as prefix.');
            }
            if (uri === "") {
              this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
              tag2.uri = prefix;
            }
          }
        }
        if (attribList.length === 0) {
          return;
        }
        const { attributes } = tag2;
        const seen = /* @__PURE__ */ new Set();
        for (const attr of attribList) {
          const { name, prefix, local } = attr;
          let uri;
          let eqname;
          if (prefix === "") {
            uri = name === "xmlns" ? XMLNS_NAMESPACE : "";
            eqname = name;
          } else {
            uri = this.resolve(prefix);
            if (uri === void 0) {
              this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
              uri = prefix;
            }
            eqname = `{${uri}}${local}`;
          }
          if (seen.has(eqname)) {
            this.fail(`duplicate attribute: ${eqname}.`);
          }
          seen.add(eqname);
          attr.uri = uri;
          attributes[name] = attr;
        }
        this.attribList = [];
      }
      processAttribsPlain() {
        const { attribList } = this;
        const attributes = this.tag.attributes;
        for (const { name, value } of attribList) {
          if (attributes[name] !== void 0) {
            this.fail(`duplicate attribute: ${name}.`);
          }
          attributes[name] = value;
        }
        this.attribList = [];
      }
      /**
       * Handle a complete open tag. This parser code calls this once it has seen
       * the whole tag. This method checks for well-formeness and then emits
       * ``onopentag``.
       */
      openTag() {
        var _a;
        this.processAttribs();
        const { tags } = this;
        const tag2 = this.tag;
        tag2.isSelfClosing = false;
        (_a = this.openTagHandler) === null || _a === void 0 ? void 0 : _a.call(this, tag2);
        tags.push(tag2);
        this.state = S_TEXT;
        this.name = "";
      }
      /**
       * Handle a complete self-closing tag. This parser code calls this once it has
       * seen the whole tag. This method checks for well-formeness and then emits
       * ``onopentag`` and ``onclosetag``.
       */
      openSelfClosingTag() {
        var _a, _b, _c;
        this.processAttribs();
        const { tags } = this;
        const tag2 = this.tag;
        tag2.isSelfClosing = true;
        (_a = this.openTagHandler) === null || _a === void 0 ? void 0 : _a.call(this, tag2);
        (_b = this.closeTagHandler) === null || _b === void 0 ? void 0 : _b.call(this, tag2);
        const top = this.tag = (_c = tags[tags.length - 1]) !== null && _c !== void 0 ? _c : null;
        if (top === null) {
          this.closedRoot = true;
        }
        this.state = S_TEXT;
        this.name = "";
      }
      /**
       * Handle a complete close tag. This parser code calls this once it has seen
       * the whole tag. This method checks for well-formeness and then emits
       * ``onclosetag``.
       */
      closeTag() {
        const { tags, name } = this;
        this.state = S_TEXT;
        this.name = "";
        if (name === "") {
          this.fail("weird empty close tag.");
          this.text += "</>";
          return;
        }
        const handler = this.closeTagHandler;
        let l = tags.length;
        while (l-- > 0) {
          const tag2 = this.tag = tags.pop();
          this.topNS = tag2.ns;
          handler === null || handler === void 0 ? void 0 : handler(tag2);
          if (tag2.name === name) {
            break;
          }
          this.fail("unexpected close tag.");
        }
        if (l === 0) {
          this.closedRoot = true;
        } else if (l < 0) {
          this.fail(`unmatched closing tag: ${name}.`);
          this.text += `</${name}>`;
        }
      }
      /**
       * Resolves an entity. Makes any necessary well-formedness checks.
       *
       * @param entity The entity to resolve.
       *
       * @returns The parsed entity.
       */
      parseEntity(entity) {
        if (entity[0] !== "#") {
          const defined = this.ENTITIES[entity];
          if (defined !== void 0) {
            return defined;
          }
          this.fail(this.isName(entity) ? "undefined entity." : "disallowed character in entity name.");
          return `&${entity};`;
        }
        let num = NaN;
        if (entity[1] === "x" && /^#x[0-9a-f]+$/i.test(entity)) {
          num = parseInt(entity.slice(2), 16);
        } else if (/^#[0-9]+$/.test(entity)) {
          num = parseInt(entity.slice(1), 10);
        }
        if (!this.isChar(num)) {
          this.fail("malformed character entity.");
          return `&${entity};`;
        }
        return String.fromCodePoint(num);
      }
    };
    exports.SaxesParser = SaxesParser2;
  }
});

// client.modules/source-refresh.js
import { createElement as h3, useEffect as useEffect2, useRef as useRef2, useState as useState2 } from "react";

// client.modules/views.js
import { createElement as h2, useEffect, useRef, useState, useMemo as useMemo2 } from "react";

// client.modules/diff.js
function compare(before, after) {
  const a = before.split("\n"), b = after.split("\n");
  let start = 0, i = a.length, j = b.length;
  while (start < i && start < j && a[start] === b[start]) start++;
  while (i > start && j > start && a[i - 1] === b[j - 1]) {
    i--;
    j--;
  }
  const edits = [];
  const add = (type, line, text4) => edits.push({ type, line: line + 1, text: text4 });
  const width = j - start + 1, size2 = (i - start + 1) * width;
  if (size2 > 1e6) {
    for (let x2 = start; x2 < i; x2++) add("-", x2, a[x2]);
    for (let y2 = start; y2 < j; y2++) add("+", y2, b[y2]);
    return { edits, block: true };
  }
  const lengths = new Uint32Array(size2);
  const index2 = (x2, y2) => (x2 - start) * width + y2 - start;
  for (let x2 = i - 1; x2 >= start; x2--)
    for (let y2 = j - 1; y2 >= start; y2--)
      lengths[index2(x2, y2)] = a[x2] === b[y2] ? 1 + lengths[index2(x2 + 1, y2 + 1)] : Math.max(lengths[index2(x2 + 1, y2)], lengths[index2(x2, y2 + 1)]);
  let x = start, y = start;
  while (x < i || y < j) {
    if (x < i && y < j && a[x] === b[y]) {
      x++;
      y++;
    } else if (y === j || x < i && lengths[index2(x + 1, y)] >= lengths[index2(x, y + 1)]) {
      add("-", x, a[x++]);
    } else add("+", y, b[y++]);
  }
  return { edits, block: false };
}

// client.modules/markdown.js
import { createElement as h, Fragment, useMemo } from "react";

// node_modules/mdast-util-to-string/lib/index.js
var emptyOptions = {};
function toString(value, options) {
  const settings = options || emptyOptions;
  const includeImageAlt = typeof settings.includeImageAlt === "boolean" ? settings.includeImageAlt : true;
  const includeHtml = typeof settings.includeHtml === "boolean" ? settings.includeHtml : true;
  return one(value, includeImageAlt, includeHtml);
}
function one(value, includeImageAlt, includeHtml) {
  if (node(value)) {
    if ("value" in value) {
      return value.type === "html" && !includeHtml ? "" : value.value;
    }
    if (includeImageAlt && "alt" in value && value.alt) {
      return value.alt;
    }
    if ("children" in value) {
      return all(value.children, includeImageAlt, includeHtml);
    }
  }
  if (Array.isArray(value)) {
    return all(value, includeImageAlt, includeHtml);
  }
  return "";
}
function all(values, includeImageAlt, includeHtml) {
  const result = [];
  let index2 = -1;
  while (++index2 < values.length) {
    result[index2] = one(values[index2], includeImageAlt, includeHtml);
  }
  return result.join("");
}
function node(value) {
  return Boolean(value && typeof value === "object");
}

// node_modules/decode-named-character-reference/index.dom.js
var element = document.createElement("i");
function decodeNamedCharacterReference(value) {
  const characterReference2 = "&" + value + ";";
  element.innerHTML = characterReference2;
  const character = element.textContent;
  if (character.charCodeAt(character.length - 1) === 59 && value !== "semi") {
    return false;
  }
  return character === characterReference2 ? false : character;
}

// node_modules/micromark-util-chunked/index.js
function splice(list2, start, remove, items) {
  const end = list2.length;
  let chunkStart = 0;
  let parameters;
  if (start < 0) {
    start = -start > end ? 0 : end + start;
  } else {
    start = start > end ? end : start;
  }
  remove = remove > 0 ? remove : 0;
  if (items.length < 1e4) {
    parameters = Array.from(items);
    parameters.unshift(start, remove);
    list2.splice(...parameters);
  } else {
    if (remove) list2.splice(start, remove);
    while (chunkStart < items.length) {
      parameters = items.slice(chunkStart, chunkStart + 1e4);
      parameters.unshift(start, 0);
      list2.splice(...parameters);
      chunkStart += 1e4;
      start += 1e4;
    }
  }
}
function push(list2, items) {
  if (list2.length > 0) {
    splice(list2, list2.length, 0, items);
    return list2;
  }
  return items;
}

// node_modules/micromark-util-combine-extensions/index.js
var hasOwnProperty = {}.hasOwnProperty;
function combineExtensions(extensions) {
  const all2 = {};
  let index2 = -1;
  while (++index2 < extensions.length) {
    syntaxExtension(all2, extensions[index2]);
  }
  return all2;
}
function syntaxExtension(all2, extension2) {
  let hook;
  for (hook in extension2) {
    const maybe = hasOwnProperty.call(all2, hook) ? all2[hook] : void 0;
    const left = maybe || (all2[hook] = {});
    const right = extension2[hook];
    let code2;
    if (right) {
      for (code2 in right) {
        if (!hasOwnProperty.call(left, code2)) left[code2] = [];
        const value = right[code2];
        constructs(
          // @ts-expect-error Looks like a list.
          left[code2],
          Array.isArray(value) ? value : value ? [value] : []
        );
      }
    }
  }
}
function constructs(existing, list2) {
  let index2 = -1;
  const before = [];
  while (++index2 < list2.length) {
    ;
    (list2[index2].add === "after" ? existing : before).push(list2[index2]);
  }
  splice(existing, 0, 0, before);
}

// node_modules/micromark-util-decode-numeric-character-reference/index.js
function decodeNumericCharacterReference(value, base) {
  const code2 = Number.parseInt(value, base);
  if (
    // C0 except for HT, LF, FF, CR, space.
    code2 < 9 || code2 === 11 || code2 > 13 && code2 < 32 || // Control character (DEL) of C0, and C1 controls.
    code2 > 126 && code2 < 160 || // Lone high surrogates and low surrogates.
    code2 > 55295 && code2 < 57344 || // Noncharacters.
    code2 > 64975 && code2 < 65008 || /* eslint-disable no-bitwise */
    (code2 & 65535) === 65535 || (code2 & 65535) === 65534 || /* eslint-enable no-bitwise */
    // Out of range
    code2 > 1114111
  ) {
    return "\uFFFD";
  }
  return String.fromCodePoint(code2);
}

// node_modules/micromark-util-normalize-identifier/index.js
function normalizeIdentifier(value) {
  return value.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}

// node_modules/micromark-util-character/index.js
var asciiAlpha = regexCheck(/[A-Za-z]/);
var asciiAlphanumeric = regexCheck(/[\dA-Za-z]/);
var asciiAtext = regexCheck(/[#-'*+\--9=?A-Z^-~]/);
function asciiControl(code2) {
  return (
    // Special whitespace codes (which have negative values), C0 and Control
    // character DEL
    code2 !== null && (code2 < 32 || code2 === 127)
  );
}
var asciiDigit = regexCheck(/\d/);
var asciiHexDigit = regexCheck(/[\dA-Fa-f]/);
var asciiPunctuation = regexCheck(/[!-/:-@[-`{-~]/);
function markdownLineEnding(code2) {
  return code2 !== null && code2 < -2;
}
function markdownLineEndingOrSpace(code2) {
  return code2 !== null && (code2 < 0 || code2 === 32);
}
function markdownSpace(code2) {
  return code2 === -2 || code2 === -1 || code2 === 32;
}
var unicodePunctuation = regexCheck(/\p{P}|\p{S}/u);
var unicodeWhitespace = regexCheck(/\s/);
function regexCheck(regex) {
  return check;
  function check(code2) {
    return code2 !== null && code2 > -1 && regex.test(String.fromCharCode(code2));
  }
}

// node_modules/micromark-factory-space/index.js
function factorySpace(effects, ok3, type, max) {
  const limit = max ? max - 1 : Infinity;
  let size2 = 0;
  return start;
  function start(code2) {
    if (markdownSpace(code2)) {
      effects.enter(type);
      return prefix(code2);
    }
    return ok3(code2);
  }
  function prefix(code2) {
    if (markdownSpace(code2) && size2++ < limit) {
      effects.consume(code2);
      return prefix;
    }
    effects.exit(type);
    return ok3(code2);
  }
}
function factorySpaceMinMax(effects, ok3, nok, type, min, max) {
  let size2 = 0;
  return start;
  function start(code2) {
    if (max > 0 && markdownSpace(code2)) {
      effects.enter(type);
      return prefix(code2);
    }
    return after(code2);
  }
  function prefix(code2) {
    if (markdownSpace(code2) && size2 < max) {
      effects.consume(code2);
      size2++;
      return prefix;
    }
    effects.exit(type);
    return after(code2);
  }
  function after(code2) {
    return size2 >= min ? ok3(code2) : nok(code2);
  }
}

// node_modules/micromark/lib/initialize/content.js
var content = {
  tokenize: initializeContent
};
function initializeContent(effects) {
  const contentStart = effects.attempt(this.parser.constructs.contentInitial, afterContentStartConstruct, paragraphInitial);
  let previous3;
  return contentStart;
  function afterContentStartConstruct(code2) {
    if (code2 === null) {
      effects.consume(code2);
      return;
    }
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return factorySpace(effects, contentStart, "linePrefix");
  }
  function paragraphInitial(code2) {
    effects.enter("paragraph");
    return lineStart(code2);
  }
  function lineStart(code2) {
    const token = effects.enter("chunkText", {
      contentType: "text",
      previous: previous3
    });
    if (previous3) {
      previous3.next = token;
    }
    previous3 = token;
    return data(code2);
  }
  function data(code2) {
    if (code2 === null) {
      effects.exit("chunkText");
      effects.exit("paragraph");
      effects.consume(code2);
      return;
    }
    if (markdownLineEnding(code2)) {
      effects.consume(code2);
      effects.exit("chunkText");
      return lineStart;
    }
    effects.consume(code2);
    return data;
  }
}

// node_modules/micromark-util-edit-map/index.js
var EditMap = class {
  /**
   * Create a new edit map.
   *
   * @returns
   *   New instance.
   */
  constructor() {
    this.index = /* @__PURE__ */ new Map();
    this.map = [];
  }
  /**
   * Create an edit: a remove and/or add at a certain place.
   *
   * @param {number} index
   *   Index at which to apply the edit.
   * @param {number} remove
   *   Count of items to remove at the index.
   * @param {Array<Event>} add
   *   Items to add at the index.
   * @returns {undefined}
   *   Nothing.
   */
  add(index2, remove, add) {
    addImplementation(this, index2, remove, add, false);
  }
  /**
   * Create an edit: but insert `add` before existing additions, instead of
   * after them.
   *
   * @param {number} index
   *   Index at which to apply the edit.
   * @param {number} remove
   *   Count of items to remove at the index.
   * @param {Array<Event>} add
   *   Items to add at the index.
   * @returns {undefined}
   *   Nothing.
   */
  addBefore(index2, remove, add) {
    addImplementation(this, index2, remove, add, true);
  }
  /**
   * Done, change the events.
   *
   * @param {Array<Event>} events
   *   List of events to apply the edits to.
   * @returns {undefined}
   *   Nothing.
   */
  consume(events) {
    this.map.sort(function(a, b) {
      return a[0] - b[0];
    });
    if (this.map.length === 0) {
      return;
    }
    let index2 = this.map.length;
    const vecs = [];
    while (index2 > 0) {
      index2 -= 1;
      vecs.push(events.slice(this.map[index2][0] + this.map[index2][1]), this.map[index2][2]);
      events.length = this.map[index2][0];
    }
    vecs.push(events.slice());
    events.length = 0;
    let slice = vecs.pop();
    while (slice) {
      for (const element2 of slice) {
        events.push(element2);
      }
      slice = vecs.pop();
    }
    this.map.length = 0;
    this.index.clear();
  }
};
function addImplementation(editMap, at, remove, add, before) {
  if (remove === 0 && add.length === 0) {
    return;
  }
  const existing = editMap.index.get(at);
  if (existing) {
    existing[1] += remove;
    if (before) {
      add.push(...existing[2]);
      existing[2] = add;
    } else {
      existing[2].push(...add);
    }
    return;
  }
  const change = [at, remove, add];
  editMap.map.push(change);
  editMap.index.set(at, change);
}

// node_modules/micromark/lib/initialize/document.js
var document2 = {
  tokenize: initializeDocument
};
var containerConstruct = {
  tokenize: tokenizeContainer
};
function initializeDocument(effects) {
  const self = this;
  const stack = [];
  let continued = 0;
  let childFlow;
  let childToken;
  let lineStartOffset;
  return start;
  function start(code2) {
    if (continued < stack.length) {
      const item = stack[continued];
      self.containerState = item[1];
      return effects.attempt(item[0].continuation, documentContinue, checkNewContainers)(code2);
    }
    return checkNewContainers(code2);
  }
  function documentContinue(code2) {
    continued++;
    if (self.containerState._closeFlow) {
      self.containerState._closeFlow = void 0;
      if (childFlow) {
        closeFlow();
      }
      const indexBeforeExits = self.events.length;
      let indexBeforeFlow = indexBeforeExits;
      let point3;
      while (indexBeforeFlow--) {
        if (self.events[indexBeforeFlow][0] === "exit" && self.events[indexBeforeFlow][1].type === "chunkFlow") {
          point3 = self.events[indexBeforeFlow][1].end;
          break;
        }
      }
      exitContainers(continued);
      let index2 = indexBeforeExits;
      while (index2 < self.events.length) {
        self.events[index2][1].end = {
          ...point3
        };
        index2++;
      }
      const editMap = new EditMap();
      editMap.add(indexBeforeFlow + 1, 0, self.events.slice(indexBeforeExits));
      editMap.add(indexBeforeExits, index2 - indexBeforeExits, []);
      editMap.consume(self.events);
      return checkNewContainers(code2);
    }
    return start(code2);
  }
  function checkNewContainers(code2) {
    if (continued === stack.length) {
      if (!childFlow) {
        return documentContinued(code2);
      }
      if (childFlow.currentConstruct && childFlow.currentConstruct.concrete) {
        return flowStart(code2);
      }
      self.interrupt = Boolean(childFlow.currentConstruct && !childFlow._gfmTableDynamicInterruptHack);
    }
    self.containerState = {};
    return effects.check(containerConstruct, thereIsANewContainer, thereIsNoNewContainer)(code2);
  }
  function thereIsANewContainer(code2) {
    if (childFlow) {
      closeFlow();
    }
    exitContainers(continued);
    return documentContinued(code2);
  }
  function thereIsNoNewContainer(code2) {
    self.parser.lazy[self.now().line] = continued !== stack.length;
    lineStartOffset = self.now().offset;
    return flowStart(code2);
  }
  function documentContinued(code2) {
    self.containerState = {};
    return effects.attempt(containerConstruct, containerContinue, flowStart)(code2);
  }
  function containerContinue(code2) {
    continued++;
    stack.push([self.currentConstruct, self.containerState]);
    return documentContinued(code2);
  }
  function flowStart(code2) {
    if (code2 === null) {
      if (childFlow) {
        closeFlow();
      }
      exitContainers(0);
      effects.consume(code2);
      return;
    }
    childFlow = childFlow || self.parser.flow(self.now());
    effects.enter("chunkFlow", {
      _tokenizer: childFlow,
      contentType: "flow",
      previous: childToken
    });
    return flowContinue(code2);
  }
  function flowContinue(code2) {
    if (code2 === null) {
      writeToChild(effects.exit("chunkFlow"), true);
      exitContainers(0);
      effects.consume(code2);
      return;
    }
    if (markdownLineEnding(code2)) {
      effects.consume(code2);
      writeToChild(effects.exit("chunkFlow"));
      continued = 0;
      self.interrupt = void 0;
      return start;
    }
    effects.consume(code2);
    return flowContinue;
  }
  function writeToChild(token, endOfFile) {
    const stream = self.sliceStream(token);
    if (endOfFile) {
      stream.push(null);
    }
    token.previous = childToken;
    if (childToken) {
      childToken.next = token;
    }
    childToken = token;
    childFlow.defineSkip(token.start);
    childFlow.write(stream);
    if (self.parser.lazy[token.start.line]) {
      let index2 = childFlow.events.length;
      while (index2--) {
        if (
          // The token starts before the line ending…
          childFlow.events[index2][1].start.offset < lineStartOffset && // …and either is not ended yet…
          (!childFlow.events[index2][1].end || // …or ends after it.
          childFlow.events[index2][1].end.offset > lineStartOffset)
        ) {
          return;
        }
      }
      const indexBeforeExits = self.events.length;
      let indexBeforeFlow = indexBeforeExits;
      let seen;
      let point3;
      while (indexBeforeFlow--) {
        if (self.events[indexBeforeFlow][0] === "exit" && self.events[indexBeforeFlow][1].type === "chunkFlow") {
          if (seen) {
            point3 = self.events[indexBeforeFlow][1].end;
            break;
          }
          seen = true;
        }
      }
      exitContainers(continued);
      index2 = indexBeforeExits;
      while (index2 < self.events.length) {
        self.events[index2][1].end = {
          ...point3
        };
        index2++;
      }
      const editMap = new EditMap();
      editMap.add(indexBeforeFlow + 1, 0, self.events.slice(indexBeforeExits));
      editMap.add(indexBeforeExits, index2 - indexBeforeExits, []);
      editMap.consume(self.events);
    }
  }
  function exitContainers(size2) {
    let index2 = stack.length;
    while (index2-- > size2) {
      const entry = stack[index2];
      self.containerState = entry[1];
      entry[0].exit.call(self, effects);
    }
    stack.length = size2;
  }
  function closeFlow() {
    childFlow.write([null]);
    childToken = void 0;
    childFlow = void 0;
    self.containerState._closeFlow = void 0;
  }
}
function tokenizeContainer(effects, ok3, nok) {
  return factorySpace(effects, effects.attempt(this.parser.constructs.document, ok3, nok), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}

// node_modules/micromark-util-classify-character/index.js
function classifyCharacter(code2) {
  if (code2 === null || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2)) {
    return 1;
  }
  if (unicodePunctuation(code2)) {
    return 2;
  }
}

// node_modules/micromark-util-resolve-all/index.js
function resolveAll(constructs2, events, context) {
  const called = [];
  let index2 = -1;
  while (++index2 < constructs2.length) {
    const resolve = constructs2[index2].resolveAll;
    if (resolve && !called.includes(resolve)) {
      events = resolve(events, context);
      called.push(resolve);
    }
  }
  return events;
}

// node_modules/micromark-core-commonmark/lib/attention.js
var attention = {
  name: "attention",
  resolveAll: resolveAllAttention,
  tokenize: tokenizeAttention
};
function resolveAllAttention(events, context) {
  let index2 = -1;
  let nextEvents;
  while (++index2 < events.length) {
    if (events[index2][0] === "enter" && events[index2][1].type === "attentionSequence" && events[index2][1]._close) {
      let open = index2;
      while (open--) {
        if (events[open][0] === "exit" && events[open][1].type === "attentionSequence" && events[open][1]._open && // If the markers are the same:
        context.sliceSerialize(events[open][1]).charCodeAt(0) === context.sliceSerialize(events[index2][1]).charCodeAt(0)) {
          if ((events[open][1]._close || events[index2][1]._open) && (events[index2][1].end.offset - events[index2][1].start.offset) % 3 && !((events[open][1].end.offset - events[open][1].start.offset + events[index2][1].end.offset - events[index2][1].start.offset) % 3)) {
            continue;
          }
          const use = events[open][1].end.offset - events[open][1].start.offset > 1 && events[index2][1].end.offset - events[index2][1].start.offset > 1 ? 2 : 1;
          const start = {
            ...events[open][1].end
          };
          const end = {
            ...events[index2][1].start
          };
          movePoint(start, -use);
          movePoint(end, use);
          const openingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start,
            end: {
              ...events[open][1].end
            }
          };
          const closingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start: {
              ...events[index2][1].start
            },
            end
          };
          const text4 = {
            type: use > 1 ? "strongText" : "emphasisText",
            start: {
              ...events[open][1].end
            },
            end: {
              ...events[index2][1].start
            }
          };
          const group = {
            type: use > 1 ? "strong" : "emphasis",
            start: {
              ...openingSequence.start
            },
            end: {
              ...closingSequence.end
            }
          };
          events[open][1].end = {
            ...openingSequence.start
          };
          events[index2][1].start = {
            ...closingSequence.end
          };
          nextEvents = [];
          if (events[open][1].end.offset - events[open][1].start.offset) {
            nextEvents = push(nextEvents, [["enter", events[open][1], context], ["exit", events[open][1], context]]);
          }
          nextEvents = push(nextEvents, [["enter", group, context], ["enter", openingSequence, context], ["exit", openingSequence, context], ["enter", text4, context]]);
          nextEvents = push(nextEvents, resolveAll(context.parser.constructs.insideSpan.null, events.slice(open + 1, index2), context));
          nextEvents = push(nextEvents, [["exit", text4, context], ["enter", closingSequence, context], ["exit", closingSequence, context], ["exit", group, context]]);
          let offset = 0;
          if (events[index2][1].end.offset - events[index2][1].start.offset) {
            offset = 2;
            nextEvents = push(nextEvents, [["enter", events[index2][1], context], ["exit", events[index2][1], context]]);
          }
          splice(events, open - 1, index2 - open + 3, nextEvents);
          index2 = open + nextEvents.length - offset - 2;
          break;
        }
      }
    }
  }
  index2 = -1;
  while (++index2 < events.length) {
    if (events[index2][1].type === "attentionSequence") {
      events[index2][1].type = "data";
    }
  }
  return events;
}
function tokenizeAttention(effects, ok3) {
  const attentionMarkers2 = this.parser.constructs.attentionMarkers.null;
  const previous3 = this.previous;
  const before = classifyCharacter(previous3);
  let marker;
  return start;
  function start(code2) {
    marker = code2;
    effects.enter("attentionSequence");
    return inside(code2);
  }
  function inside(code2) {
    if (code2 === marker) {
      effects.consume(code2);
      return inside;
    }
    const token = effects.exit("attentionSequence");
    const after = classifyCharacter(code2);
    const open = !after || after === 2 && before || attentionMarkers2.includes(code2) && code2 !== 42 && code2 !== 95;
    const close = !before || before === 2 && after || attentionMarkers2.includes(previous3) && previous3 !== 42 && previous3 !== 95;
    token._open = Boolean(marker === 42 ? open : open && (before || !close));
    token._close = Boolean(marker === 42 ? close : close && (after || !open));
    return ok3(code2);
  }
}
function movePoint(point3, offset) {
  point3.column += offset;
  point3.offset += offset;
  point3._bufferIndex += offset;
}

// node_modules/micromark-core-commonmark/lib/autolink.js
var autolink = {
  name: "autolink",
  tokenize: tokenizeAutolink
};
function tokenizeAutolink(effects, ok3, nok) {
  let size2 = 0;
  return start;
  function start(code2) {
    effects.enter("autolink");
    effects.enter("autolinkMarker");
    effects.consume(code2);
    effects.exit("autolinkMarker");
    effects.enter("autolinkProtocol");
    return open;
  }
  function open(code2) {
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return schemeOrEmailAtext;
    }
    if (code2 === 64) {
      return nok(code2);
    }
    return emailAtext(code2);
  }
  function schemeOrEmailAtext(code2) {
    if (code2 === 43 || code2 === 45 || code2 === 46 || asciiAlphanumeric(code2)) {
      size2 = 1;
      return schemeInsideOrEmailAtext(code2);
    }
    return emailAtext(code2);
  }
  function schemeInsideOrEmailAtext(code2) {
    if (code2 === 58) {
      effects.consume(code2);
      size2 = 0;
      return urlInside;
    }
    if ((code2 === 43 || code2 === 45 || code2 === 46 || asciiAlphanumeric(code2)) && size2++ < 32) {
      effects.consume(code2);
      return schemeInsideOrEmailAtext;
    }
    size2 = 0;
    return emailAtext(code2);
  }
  function urlInside(code2) {
    if (code2 === 62) {
      effects.exit("autolinkProtocol");
      effects.enter("autolinkMarker");
      effects.consume(code2);
      effects.exit("autolinkMarker");
      effects.exit("autolink");
      return ok3;
    }
    if (code2 === null || code2 === 32 || code2 === 60 || asciiControl(code2)) {
      return nok(code2);
    }
    effects.consume(code2);
    return urlInside;
  }
  function emailAtext(code2) {
    if (code2 === 64) {
      effects.consume(code2);
      return emailAtSignOrDot;
    }
    if (asciiAtext(code2)) {
      effects.consume(code2);
      return emailAtext;
    }
    return nok(code2);
  }
  function emailAtSignOrDot(code2) {
    return asciiAlphanumeric(code2) ? emailLabel(code2) : nok(code2);
  }
  function emailLabel(code2) {
    if (code2 === 46) {
      effects.consume(code2);
      size2 = 0;
      return emailAtSignOrDot;
    }
    if (code2 === 62) {
      effects.exit("autolinkProtocol").type = "autolinkEmail";
      effects.enter("autolinkMarker");
      effects.consume(code2);
      effects.exit("autolinkMarker");
      effects.exit("autolink");
      return ok3;
    }
    return emailValue(code2);
  }
  function emailValue(code2) {
    if ((code2 === 45 || asciiAlphanumeric(code2)) && size2++ < 63) {
      const next = code2 === 45 ? emailValue : emailLabel;
      effects.consume(code2);
      return next;
    }
    return nok(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/blank-line.js
var blankLine = {
  partial: true,
  tokenize: tokenizeBlankLine
};
function tokenizeBlankLine(effects, ok3, nok) {
  return start;
  function start(code2) {
    return markdownSpace(code2) ? factorySpace(effects, after, "linePrefix")(code2) : after(code2);
  }
  function after(code2) {
    return code2 === null || markdownLineEnding(code2) ? ok3(code2) : nok(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/block-quote.js
var blockQuote = {
  continuation: {
    tokenize: tokenizeBlockQuoteContinuation
  },
  exit,
  name: "blockQuote",
  tokenize: tokenizeBlockQuoteStart
};
function tokenizeBlockQuoteStart(effects, ok3, nok) {
  const self = this;
  return start;
  function start(code2) {
    if (code2 === 62) {
      const state = self.containerState;
      if (!state.open) {
        effects.enter("blockQuote", {
          _container: true
        });
        state.open = true;
      }
      effects.enter("blockQuotePrefix");
      effects.enter("blockQuoteMarker");
      effects.consume(code2);
      effects.exit("blockQuoteMarker");
      return after;
    }
    return nok(code2);
  }
  function after(code2) {
    if (markdownSpace(code2)) {
      effects.enter("blockQuotePrefixWhitespace");
      effects.consume(code2);
      effects.exit("blockQuotePrefixWhitespace");
      effects.exit("blockQuotePrefix");
      return ok3;
    }
    effects.exit("blockQuotePrefix");
    return ok3(code2);
  }
}
function tokenizeBlockQuoteContinuation(effects, ok3, nok) {
  const self = this;
  return contStart;
  function contStart(code2) {
    if (markdownSpace(code2)) {
      return factorySpace(effects, contBefore, "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2);
    }
    return contBefore(code2);
  }
  function contBefore(code2) {
    return effects.attempt(blockQuote, ok3, nok)(code2);
  }
}
function exit(effects) {
  effects.exit("blockQuote");
}

// node_modules/micromark-core-commonmark/lib/character-escape.js
var characterEscape = {
  name: "characterEscape",
  tokenize: tokenizeCharacterEscape
};
function tokenizeCharacterEscape(effects, ok3, nok) {
  return start;
  function start(code2) {
    effects.enter("characterEscape");
    effects.enter("escapeMarker");
    effects.consume(code2);
    effects.exit("escapeMarker");
    return inside;
  }
  function inside(code2) {
    if (asciiPunctuation(code2)) {
      effects.enter("characterEscapeValue");
      effects.consume(code2);
      effects.exit("characterEscapeValue");
      effects.exit("characterEscape");
      return ok3;
    }
    return nok(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/character-reference.js
var characterReference = {
  name: "characterReference",
  tokenize: tokenizeCharacterReference
};
function tokenizeCharacterReference(effects, ok3, nok) {
  const self = this;
  let size2 = 0;
  let max;
  let test;
  return start;
  function start(code2) {
    effects.enter("characterReference");
    effects.enter("characterReferenceMarker");
    effects.consume(code2);
    effects.exit("characterReferenceMarker");
    return open;
  }
  function open(code2) {
    if (code2 === 35) {
      effects.enter("characterReferenceMarkerNumeric");
      effects.consume(code2);
      effects.exit("characterReferenceMarkerNumeric");
      return numeric;
    }
    effects.enter("characterReferenceValue");
    max = 31;
    test = asciiAlphanumeric;
    return value(code2);
  }
  function numeric(code2) {
    if (code2 === 88 || code2 === 120) {
      effects.enter("characterReferenceMarkerHexadecimal");
      effects.consume(code2);
      effects.exit("characterReferenceMarkerHexadecimal");
      effects.enter("characterReferenceValue");
      max = 6;
      test = asciiHexDigit;
      return value;
    }
    effects.enter("characterReferenceValue");
    max = 7;
    test = asciiDigit;
    return value(code2);
  }
  function value(code2) {
    if (code2 === 59 && size2) {
      const token = effects.exit("characterReferenceValue");
      if (test === asciiAlphanumeric && !decodeNamedCharacterReference(self.sliceSerialize(token))) {
        return nok(code2);
      }
      effects.enter("characterReferenceMarker");
      effects.consume(code2);
      effects.exit("characterReferenceMarker");
      effects.exit("characterReference");
      return ok3;
    }
    if (test(code2) && size2++ < max) {
      effects.consume(code2);
      return value;
    }
    return nok(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/partial-non-lazy-continuation.js
var nonLazyContinuation = {
  partial: true,
  tokenize: tokenizeNonLazyContinuation
};
function tokenizeNonLazyContinuation(effects, ok3, nok) {
  const self = this;
  return start;
  function start(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return after;
  }
  function after(code2) {
    return self.parser.lazy[self.now().line] ? nok(code2) : ok3(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/code-fenced.js
var codeFenced = {
  concrete: true,
  name: "codeFenced",
  tokenize: tokenizeCodeFenced
};
function tokenizeCodeFenced(effects, ok3, nok) {
  const self = this;
  const closeStart = {
    partial: true,
    tokenize: tokenizeCloseStart
  };
  let initialPrefix = 0;
  let sizeOpen = 0;
  let marker;
  return start;
  function start(code2) {
    return beforeSequenceOpen(code2);
  }
  function beforeSequenceOpen(code2) {
    const tail = self.events[self.events.length - 1];
    initialPrefix = tail && tail[1].type === "linePrefix" ? tail[2].sliceSerialize(tail[1], true).length : 0;
    marker = code2;
    effects.enter("codeFenced");
    effects.enter("codeFencedFence");
    effects.enter("codeFencedFenceSequence");
    return sequenceOpen(code2);
  }
  function sequenceOpen(code2) {
    if (code2 === marker) {
      sizeOpen++;
      effects.consume(code2);
      return sequenceOpen;
    }
    if (sizeOpen < 3) {
      return nok(code2);
    }
    effects.exit("codeFencedFenceSequence");
    return markdownSpace(code2) ? factorySpace(effects, infoBefore, "whitespace")(code2) : infoBefore(code2);
  }
  function infoBefore(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("codeFencedFence");
      return self.interrupt ? ok3(code2) : effects.check(nonLazyContinuation, atNonLazyBreak, after)(code2);
    }
    effects.enter("codeFencedFenceInfo");
    effects.enter("chunkString", {
      contentType: "string"
    });
    return info(code2);
  }
  function info(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceInfo");
      return infoBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceInfo");
      return factorySpace(effects, metaBefore, "whitespace")(code2);
    }
    if (code2 === 96 && code2 === marker) {
      return nok(code2);
    }
    effects.consume(code2);
    return info;
  }
  function metaBefore(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return infoBefore(code2);
    }
    effects.enter("codeFencedFenceMeta");
    effects.enter("chunkString", {
      contentType: "string"
    });
    return meta(code2);
  }
  function meta(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceMeta");
      return infoBefore(code2);
    }
    if (code2 === 96 && code2 === marker) {
      return nok(code2);
    }
    effects.consume(code2);
    return meta;
  }
  function atNonLazyBreak(code2) {
    return effects.attempt(closeStart, after, contentBefore)(code2);
  }
  function contentBefore(code2) {
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return contentStart;
  }
  function contentStart(code2) {
    return initialPrefix > 0 && markdownSpace(code2) ? factorySpace(effects, beforeContentChunk, "linePrefix", initialPrefix + 1)(code2) : beforeContentChunk(code2);
  }
  function beforeContentChunk(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return effects.check(nonLazyContinuation, atNonLazyBreak, after)(code2);
    }
    effects.enter("codeFlowValue");
    return contentChunk(code2);
  }
  function contentChunk(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("codeFlowValue");
      return beforeContentChunk(code2);
    }
    effects.consume(code2);
    return contentChunk;
  }
  function after(code2) {
    effects.exit("codeFenced");
    return ok3(code2);
  }
  function tokenizeCloseStart(effects2, ok4, nok2) {
    let size2 = 0;
    return startBefore;
    function startBefore(code2) {
      effects2.enter("lineEnding");
      effects2.consume(code2);
      effects2.exit("lineEnding");
      return start2;
    }
    function start2(code2) {
      effects2.enter("codeFencedFence");
      return markdownSpace(code2) ? factorySpace(effects2, beforeSequenceClose, "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2) : beforeSequenceClose(code2);
    }
    function beforeSequenceClose(code2) {
      if (code2 === marker) {
        effects2.enter("codeFencedFenceSequence");
        return sequenceClose(code2);
      }
      return nok2(code2);
    }
    function sequenceClose(code2) {
      if (code2 === marker) {
        size2++;
        effects2.consume(code2);
        return sequenceClose;
      }
      if (size2 >= sizeOpen) {
        effects2.exit("codeFencedFenceSequence");
        return markdownSpace(code2) ? factorySpace(effects2, sequenceCloseAfter, "whitespace")(code2) : sequenceCloseAfter(code2);
      }
      return nok2(code2);
    }
    function sequenceCloseAfter(code2) {
      if (code2 === null || markdownLineEnding(code2)) {
        effects2.exit("codeFencedFence");
        return ok4(code2);
      }
      return nok2(code2);
    }
  }
}

// node_modules/micromark-core-commonmark/lib/code-indented.js
var codeIndented = {
  name: "codeIndented",
  tokenize: tokenizeCodeIndented
};
var furtherStart = {
  partial: true,
  tokenize: tokenizeFurtherStart
};
function tokenizeCodeIndented(effects, ok3, nok) {
  return start;
  function start(code2) {
    effects.enter("codeIndented");
    return factorySpaceMinMax(effects, atBreak, nok, "linePrefix", 4, 4)(code2);
  }
  function atBreak(code2) {
    if (code2 === null) {
      return after(code2);
    }
    if (markdownLineEnding(code2)) {
      return effects.attempt(furtherStart, atBreak, after)(code2);
    }
    effects.enter("codeFlowValue");
    return inside(code2);
  }
  function inside(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("codeFlowValue");
      return atBreak(code2);
    }
    effects.consume(code2);
    return inside;
  }
  function after(code2) {
    effects.exit("codeIndented");
    return ok3(code2);
  }
}
function tokenizeFurtherStart(effects, ok3, nok) {
  const self = this;
  return furtherStart2;
  function furtherStart2(code2) {
    if (self.parser.lazy[self.now().line]) {
      return nok(code2);
    }
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      return furtherStart2;
    }
    return factorySpaceMinMax(effects, ok3, onNotEnoughPrefix, "linePrefix", 4, 4)(code2);
  }
  function onNotEnoughPrefix(code2) {
    return markdownLineEnding(code2) ? furtherStart2(code2) : nok(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/code-text.js
var codeText = {
  name: "codeText",
  previous,
  resolve: resolveCodeText,
  tokenize: tokenizeCodeText
};
function resolveCodeText(events) {
  let tailExitIndex = events.length - 4;
  let headEnterIndex = 3;
  let index2;
  let enter;
  if ((events[headEnterIndex][1].type === "lineEnding" || events[headEnterIndex][1].type === "space") && (events[tailExitIndex][1].type === "lineEnding" || events[tailExitIndex][1].type === "space")) {
    index2 = headEnterIndex;
    while (++index2 < tailExitIndex) {
      if (events[index2][1].type === "codeTextData") {
        events[headEnterIndex][1].type = "codeTextPadding";
        events[tailExitIndex][1].type = "codeTextPadding";
        headEnterIndex += 2;
        tailExitIndex -= 2;
        break;
      }
    }
  }
  index2 = headEnterIndex - 1;
  tailExitIndex++;
  while (++index2 <= tailExitIndex) {
    if (enter === void 0) {
      if (index2 !== tailExitIndex && events[index2][1].type !== "lineEnding") {
        enter = index2;
      }
    } else if (index2 === tailExitIndex || events[index2][1].type === "lineEnding") {
      events[enter][1].type = "codeTextData";
      if (index2 !== enter + 2) {
        events[enter][1].end = events[index2 - 1][1].end;
        events.splice(enter + 2, index2 - enter - 2);
        tailExitIndex -= index2 - enter - 2;
        index2 = enter + 2;
      }
      enter = void 0;
    }
  }
  return events;
}
function previous(code2) {
  return code2 !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function tokenizeCodeText(effects, ok3, nok) {
  const self = this;
  let sizeOpen = 0;
  let size2;
  let token;
  return start;
  function start(code2) {
    effects.enter("codeText");
    effects.enter("codeTextSequence");
    return sequenceOpen(code2);
  }
  function sequenceOpen(code2) {
    if (code2 === 96) {
      effects.consume(code2);
      sizeOpen++;
      return sequenceOpen;
    }
    effects.exit("codeTextSequence");
    return between(code2);
  }
  function between(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (code2 === 32) {
      effects.enter("space");
      effects.consume(code2);
      effects.exit("space");
      return between;
    }
    if (code2 === 96) {
      token = effects.enter("codeTextSequence");
      size2 = 0;
      return sequenceClose(code2);
    }
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      return between;
    }
    effects.enter("codeTextData");
    return data(code2);
  }
  function data(code2) {
    if (code2 === null || code2 === 32 || code2 === 96 || markdownLineEnding(code2)) {
      effects.exit("codeTextData");
      return between(code2);
    }
    effects.consume(code2);
    return data;
  }
  function sequenceClose(code2) {
    if (code2 === 96) {
      effects.consume(code2);
      size2++;
      return sequenceClose;
    }
    if (size2 === sizeOpen) {
      effects.exit("codeTextSequence");
      effects.exit("codeText");
      return ok3(code2);
    }
    token.type = "codeTextData";
    return data(code2);
  }
}

// node_modules/micromark-util-subtokenize/lib/splice-buffer.js
var SpliceBuffer = class {
  /**
   * @param {ReadonlyArray<T> | null | undefined} [initial]
   *   Initial items (optional).
   * @returns
   *   Splice buffer.
   */
  constructor(initial) {
    this.left = initial ? [...initial] : [];
    this.right = [];
  }
  /**
   * Array access;
   * does not move the cursor.
   *
   * @param {number} index
   *   Index.
   * @return {T}
   *   Item.
   */
  get(index2) {
    if (index2 < 0 || index2 >= this.left.length + this.right.length) {
      throw new RangeError("Cannot access index `" + index2 + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
    }
    if (index2 < this.left.length) return this.left[index2];
    return this.right[this.right.length - index2 + this.left.length - 1];
  }
  /**
   * The length of the splice buffer, one greater than the largest index in the
   * array.
   */
  get length() {
    return this.left.length + this.right.length;
  }
  /**
   * Remove and return `list[0]`;
   * moves the cursor to `0`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  shift() {
    this.setCursor(0);
    return this.right.pop();
  }
  /**
   * Slice the buffer to get an array;
   * does not move the cursor.
   *
   * @param {number} start
   *   Start.
   * @param {number | null | undefined} [end]
   *   End (optional).
   * @returns {Array<T>}
   *   Array of items.
   */
  slice(start, end) {
    const stop = end === null || end === void 0 ? Number.POSITIVE_INFINITY : end;
    if (stop < this.left.length) {
      return this.left.slice(start, stop);
    }
    if (start > this.left.length) {
      return this.right.slice(this.right.length - stop + this.left.length, this.right.length - start + this.left.length).reverse();
    }
    return this.left.slice(start).concat(this.right.slice(this.right.length - stop + this.left.length).reverse());
  }
  /**
   * Mimics the behavior of Array.prototype.splice() except for the change of
   * interface necessary to avoid segfaults when patching in very large arrays.
   *
   * This operation moves cursor is moved to `start` and results in the cursor
   * placed after any inserted items.
   *
   * @param {number} start
   *   Start;
   *   zero-based index at which to start changing the array;
   *   negative numbers count backwards from the end of the array and values
   *   that are out-of bounds are clamped to the appropriate end of the array.
   * @param {number | null | undefined} [deleteCount=0]
   *   Delete count (default: `0`);
   *   maximum number of elements to delete, starting from start.
   * @param {Array<T> | null | undefined} [items=[]]
   *   Items to include in place of the deleted items (default: `[]`).
   * @return {Array<T>}
   *   Any removed items.
   */
  splice(start, deleteCount, items) {
    const count = deleteCount || 0;
    this.setCursor(Math.trunc(start));
    const removed = this.right.splice(this.right.length - count, Number.POSITIVE_INFINITY);
    if (items) chunkedPush(this.left, items);
    return removed.reverse();
  }
  /**
   * Remove and return the highest-numbered item in the array, so
   * `list[list.length - 1]`;
   * Moves the cursor to `length`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  pop() {
    this.setCursor(Number.POSITIVE_INFINITY);
    return this.left.pop();
  }
  /**
   * Inserts a single item to the high-numbered side of the array;
   * moves the cursor to `length`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  push(item) {
    this.setCursor(Number.POSITIVE_INFINITY);
    this.left.push(item);
  }
  /**
   * Inserts many items to the high-numbered side of the array.
   * Moves the cursor to `length`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  pushMany(items) {
    this.setCursor(Number.POSITIVE_INFINITY);
    chunkedPush(this.left, items);
  }
  /**
   * Inserts a single item to the low-numbered side of the array;
   * Moves the cursor to `0`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  unshift(item) {
    this.setCursor(0);
    this.right.push(item);
  }
  /**
   * Inserts many items to the low-numbered side of the array;
   * moves the cursor to `0`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  unshiftMany(items) {
    this.setCursor(0);
    chunkedPush(this.right, items.reverse());
  }
  /**
   * Move the cursor to a specific position in the array. Requires
   * time proportional to the distance moved.
   *
   * If `n < 0`, the cursor will end up at the beginning.
   * If `n > length`, the cursor will end up at the end.
   *
   * @param {number} n
   *   Position.
   * @return {undefined}
   *   Nothing.
   */
  setCursor(n) {
    if (n === this.left.length || n > this.left.length && this.right.length === 0 || n < 0 && this.left.length === 0) return;
    if (n < this.left.length) {
      const removed = this.left.splice(n, Number.POSITIVE_INFINITY);
      chunkedPush(this.right, removed.reverse());
    } else {
      const removed = this.right.splice(this.left.length + this.right.length - n, Number.POSITIVE_INFINITY);
      chunkedPush(this.left, removed.reverse());
    }
  }
};
function chunkedPush(list2, right) {
  let chunkStart = 0;
  if (right.length < 1e4) {
    list2.push(...right);
  } else {
    while (chunkStart < right.length) {
      list2.push(...right.slice(chunkStart, chunkStart + 1e4));
      chunkStart += 1e4;
    }
  }
}

// node_modules/micromark-util-subtokenize/index.js
function subtokenize(eventsArray) {
  const jumps = {};
  let index2 = -1;
  let event;
  let lineIndex;
  let otherIndex;
  let otherEvent;
  let parameters;
  let subevents;
  let more;
  const events = new SpliceBuffer(eventsArray);
  while (++index2 < events.length) {
    while (index2 in jumps) {
      index2 = jumps[index2];
    }
    event = events.get(index2);
    if (index2 && event[1].type === "chunkFlow" && events.get(index2 - 1)[1].type === "listItemPrefix") {
      subevents = event[1]._tokenizer.events;
      otherIndex = 0;
      if (otherIndex < subevents.length && subevents[otherIndex][1].type === "lineEndingBlank") {
        otherIndex += 2;
      }
      if (otherIndex < subevents.length && subevents[otherIndex][1].type === "content") {
        while (++otherIndex < subevents.length) {
          if (subevents[otherIndex][1].type === "content") {
            break;
          }
          if (subevents[otherIndex][1].type === "chunkText") {
            subevents[otherIndex][1]._isInFirstContentOfListItem = true;
            otherIndex++;
          }
        }
      }
    }
    if (event[0] === "enter") {
      if (event[1].contentType) {
        Object.assign(jumps, subcontent(events, index2));
        index2 = jumps[index2];
        more = true;
      }
    } else if (event[1]._container) {
      otherIndex = index2;
      lineIndex = void 0;
      while (otherIndex--) {
        otherEvent = events.get(otherIndex);
        if (otherEvent[1].type === "lineEnding" || otherEvent[1].type === "lineEndingBlank") {
          if (otherEvent[0] === "enter") {
            if (lineIndex) {
              events.get(lineIndex)[1].type = "lineEndingBlank";
            }
            otherEvent[1].type = "lineEnding";
            lineIndex = otherIndex;
          }
        } else if (otherEvent[1].type === "linePrefix" || otherEvent[1].type === "listItemIndent") {
        } else {
          break;
        }
      }
      if (lineIndex) {
        event[1].end = {
          ...events.get(lineIndex)[1].start
        };
        parameters = events.slice(lineIndex, index2);
        parameters.unshift(event);
        events.splice(lineIndex, index2 - lineIndex + 1, parameters);
      }
    }
  }
  splice(eventsArray, 0, Number.POSITIVE_INFINITY, events.slice(0));
  return !more;
}
function subcontent(events, eventIndex) {
  const token = events.get(eventIndex)[1];
  const context = events.get(eventIndex)[2];
  let startPosition = eventIndex - 1;
  const startPositions = [];
  let tokenizer = token._tokenizer;
  if (!tokenizer) {
    tokenizer = context.parser[token.contentType](token.start);
    if (token._contentTypeTextTrailing) {
      tokenizer._contentTypeTextTrailing = true;
    }
  }
  const childEvents = tokenizer.events;
  const jumps = [];
  const gaps = {};
  let stream;
  let previous3;
  let index2 = -1;
  let current = token;
  let adjust = 0;
  let start = 0;
  const breaks = [start];
  while (current) {
    while (events.get(++startPosition)[1] !== current) {
    }
    startPositions.push(startPosition);
    if (!current._tokenizer) {
      stream = context.sliceStream(current);
      if (!current.next) {
        stream.push(null);
      }
      if (previous3) {
        tokenizer.defineSkip(current.start);
      }
      if (current._isInFirstContentOfListItem) {
        tokenizer._gfmTasklistFirstContentOfListItem = true;
      }
      tokenizer.write(stream);
      if (current._isInFirstContentOfListItem) {
        tokenizer._gfmTasklistFirstContentOfListItem = void 0;
      }
    }
    previous3 = current;
    current = current.next;
  }
  current = token;
  while (++index2 < childEvents.length) {
    if (
      // Find a void token that includes a break.
      childEvents[index2][0] === "exit" && childEvents[index2 - 1][0] === "enter" && childEvents[index2][1].type === childEvents[index2 - 1][1].type && childEvents[index2][1].start.line !== childEvents[index2][1].end.line
    ) {
      start = index2 + 1;
      breaks.push(start);
      current._tokenizer = void 0;
      current.previous = void 0;
      current = current.next;
    }
  }
  tokenizer.events = [];
  if (current) {
    current._tokenizer = void 0;
    current.previous = void 0;
  } else {
    breaks.pop();
  }
  index2 = breaks.length;
  while (index2--) {
    const slice = childEvents.slice(breaks[index2], breaks[index2 + 1]);
    const start2 = startPositions.pop();
    jumps.push([start2, start2 + slice.length - 1]);
    events.splice(start2, 2, slice);
  }
  jumps.reverse();
  index2 = -1;
  while (++index2 < jumps.length) {
    gaps[adjust + jumps[index2][0]] = adjust + jumps[index2][1];
    adjust += jumps[index2][1] - jumps[index2][0] - 1;
  }
  return gaps;
}

// node_modules/micromark-core-commonmark/lib/content.js
var content2 = {
  resolve: resolveContent,
  tokenize: tokenizeContent
};
var continuationConstruct = {
  partial: true,
  tokenize: tokenizeContinuation
};
function resolveContent(events) {
  subtokenize(events);
  return events;
}
function tokenizeContent(effects, ok3) {
  let previous3;
  return chunkStart;
  function chunkStart(code2) {
    effects.enter("content");
    previous3 = effects.enter("chunkContent", {
      contentType: "content"
    });
    return chunkInside(code2);
  }
  function chunkInside(code2) {
    if (code2 === null) {
      return contentEnd(code2);
    }
    if (markdownLineEnding(code2)) {
      return effects.check(continuationConstruct, contentContinue, contentEnd)(code2);
    }
    effects.consume(code2);
    return chunkInside;
  }
  function contentEnd(code2) {
    effects.exit("chunkContent");
    effects.exit("content");
    return ok3(code2);
  }
  function contentContinue(code2) {
    effects.consume(code2);
    effects.exit("chunkContent");
    previous3.next = effects.enter("chunkContent", {
      contentType: "content",
      previous: previous3
    });
    previous3 = previous3.next;
    return chunkInside;
  }
}
function tokenizeContinuation(effects, ok3, nok) {
  const self = this;
  return startLookahead;
  function startLookahead(code2) {
    effects.exit("chunkContent");
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return factorySpace(effects, prefixed, "linePrefix");
  }
  function prefixed(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return nok(code2);
    }
    const tail = self.events[self.events.length - 1];
    if (!self.parser.constructs.disable.null.includes("codeIndented") && tail && tail[1].type === "linePrefix" && tail[2].sliceSerialize(tail[1], true).length >= 4) {
      return ok3(code2);
    }
    return effects.interrupt(self.parser.constructs.flow, nok, ok3)(code2);
  }
}

// node_modules/micromark-factory-destination/index.js
function factoryDestination(effects, ok3, nok, type, literalType, literalMarkerType, rawType, stringType, max) {
  const limit = max || Number.POSITIVE_INFINITY;
  let balance = 0;
  return start;
  function start(code2) {
    if (code2 === 60) {
      effects.enter(type);
      effects.enter(literalType);
      effects.enter(literalMarkerType);
      effects.consume(code2);
      effects.exit(literalMarkerType);
      return enclosedBefore;
    }
    if (code2 === null || code2 === 32 || code2 === 41 || asciiControl(code2)) {
      return nok(code2);
    }
    effects.enter(type);
    effects.enter(rawType);
    effects.enter(stringType);
    effects.enter("chunkString", {
      contentType: "string"
    });
    return raw(code2);
  }
  function enclosedBefore(code2) {
    if (code2 === 62) {
      effects.enter(literalMarkerType);
      effects.consume(code2);
      effects.exit(literalMarkerType);
      effects.exit(literalType);
      effects.exit(type);
      return ok3;
    }
    effects.enter(stringType);
    effects.enter("chunkString", {
      contentType: "string"
    });
    return enclosed(code2);
  }
  function enclosed(code2) {
    if (code2 === 62) {
      effects.exit("chunkString");
      effects.exit(stringType);
      return enclosedBefore(code2);
    }
    if (code2 === null || code2 === 60 || markdownLineEnding(code2)) {
      return nok(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? enclosedEscape : enclosed;
  }
  function enclosedEscape(code2) {
    if (code2 === 60 || code2 === 62 || code2 === 92) {
      effects.consume(code2);
      return enclosed;
    }
    return enclosed(code2);
  }
  function raw(code2) {
    if (!balance && (code2 === null || code2 === 41 || markdownLineEndingOrSpace(code2))) {
      effects.exit("chunkString");
      effects.exit(stringType);
      effects.exit(rawType);
      effects.exit(type);
      return ok3(code2);
    }
    if (balance < limit && code2 === 40) {
      effects.consume(code2);
      balance++;
      return raw;
    }
    if (code2 === 41) {
      effects.consume(code2);
      balance--;
      return raw;
    }
    if (code2 === null || code2 === 32 || code2 === 40 || asciiControl(code2)) {
      return nok(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? rawEscape : raw;
  }
  function rawEscape(code2) {
    if (code2 === 40 || code2 === 41 || code2 === 92) {
      effects.consume(code2);
      return raw;
    }
    return raw(code2);
  }
}

// node_modules/micromark-factory-label/index.js
function factoryLabel(effects, ok3, nok, type, markerType, stringType) {
  const self = this;
  let size2 = 0;
  let seen;
  return start;
  function start(code2) {
    effects.enter(type);
    effects.enter(markerType);
    effects.consume(code2);
    effects.exit(markerType);
    effects.enter(stringType);
    return atBreak;
  }
  function atBreak(code2) {
    if (size2 > 999 || code2 === null || code2 === 91 || code2 === 93 && !seen || // To do: remove in the future once we’ve switched from
    // `micromark-extension-footnote` to `micromark-extension-gfm-footnote`,
    // which doesn’t need this.
    // Hidden footnotes hook.
    /* c8 ignore next 3 */
    code2 === 94 && !size2 && "_hiddenFootnoteSupport" in self.parser.constructs) {
      return nok(code2);
    }
    if (code2 === 93) {
      effects.exit(stringType);
      effects.enter(markerType);
      effects.consume(code2);
      effects.exit(markerType);
      effects.exit(type);
      return ok3;
    }
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      return atBreak;
    }
    effects.enter("chunkString", {
      contentType: "string"
    });
    return labelInside(code2);
  }
  function labelInside(code2) {
    if (code2 === null || code2 === 91 || code2 === 93 || markdownLineEnding(code2) || size2++ > 999) {
      effects.exit("chunkString");
      return atBreak(code2);
    }
    effects.consume(code2);
    if (!seen) seen = !markdownSpace(code2);
    return code2 === 92 ? labelEscape : labelInside;
  }
  function labelEscape(code2) {
    if (code2 === 91 || code2 === 92 || code2 === 93) {
      effects.consume(code2);
      size2++;
      return labelInside;
    }
    return labelInside(code2);
  }
}

// node_modules/micromark-factory-title/index.js
function factoryTitle(effects, ok3, nok, type, markerType, stringType) {
  let marker;
  return start;
  function start(code2) {
    if (code2 === 34 || code2 === 39 || code2 === 40) {
      effects.enter(type);
      effects.enter(markerType);
      effects.consume(code2);
      effects.exit(markerType);
      marker = code2 === 40 ? 41 : code2;
      return begin;
    }
    return nok(code2);
  }
  function begin(code2) {
    if (code2 === marker) {
      effects.enter(markerType);
      effects.consume(code2);
      effects.exit(markerType);
      effects.exit(type);
      return ok3;
    }
    effects.enter(stringType);
    return atBreak(code2);
  }
  function atBreak(code2) {
    if (code2 === marker) {
      effects.exit(stringType);
      return begin(marker);
    }
    if (code2 === null) {
      return nok(code2);
    }
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      return factorySpace(effects, atBreak, "linePrefix");
    }
    effects.enter("chunkString", {
      contentType: "string"
    });
    return inside(code2);
  }
  function inside(code2) {
    if (code2 === marker || code2 === null || markdownLineEnding(code2)) {
      effects.exit("chunkString");
      return atBreak(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? escape : inside;
  }
  function escape(code2) {
    if (code2 === marker || code2 === 92) {
      effects.consume(code2);
      return inside;
    }
    return inside(code2);
  }
}

// node_modules/micromark-factory-whitespace/index.js
function factoryWhitespace(effects, ok3) {
  let seen;
  return start;
  function start(code2) {
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      seen = true;
      return start;
    }
    if (markdownSpace(code2)) {
      return factorySpace(effects, start, seen ? "linePrefix" : "lineSuffix")(code2);
    }
    return ok3(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/definition.js
var definition = {
  name: "definition",
  tokenize: tokenizeDefinition
};
var titleBefore = {
  partial: true,
  tokenize: tokenizeTitleBefore
};
function tokenizeDefinition(effects, ok3, nok) {
  const self = this;
  let identifier;
  return start;
  function start(code2) {
    effects.enter("definition");
    return before(code2);
  }
  function before(code2) {
    return factoryLabel.call(
      self,
      effects,
      labelAfter,
      // Note: we don’t need to reset the way `markdown-rs` does.
      nok,
      "definitionLabel",
      "definitionLabelMarker",
      "definitionLabelString"
    )(code2);
  }
  function labelAfter(code2) {
    identifier = normalizeIdentifier(self.sliceSerialize(self.events[self.events.length - 1][1]).slice(1, -1));
    if (code2 === 58) {
      effects.enter("definitionMarker");
      effects.consume(code2);
      effects.exit("definitionMarker");
      return markerAfter;
    }
    return nok(code2);
  }
  function markerAfter(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, destinationBefore)(code2) : destinationBefore(code2);
  }
  function destinationBefore(code2) {
    return factoryDestination(
      effects,
      destinationAfter,
      // Note: we don’t need to reset the way `markdown-rs` does.
      nok,
      "definitionDestination",
      "definitionDestinationLiteral",
      "definitionDestinationLiteralMarker",
      "definitionDestinationRaw",
      "definitionDestinationString"
    )(code2);
  }
  function destinationAfter(code2) {
    return effects.attempt(titleBefore, after, after)(code2);
  }
  function after(code2) {
    return markdownSpace(code2) ? factorySpace(effects, afterWhitespace, "whitespace")(code2) : afterWhitespace(code2);
  }
  function afterWhitespace(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("definition");
      self.parser.defined.push(identifier);
      return ok3(code2);
    }
    return nok(code2);
  }
}
function tokenizeTitleBefore(effects, ok3, nok) {
  return titleBefore2;
  function titleBefore2(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, beforeMarker)(code2) : nok(code2);
  }
  function beforeMarker(code2) {
    return factoryTitle(effects, titleAfter, nok, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(code2);
  }
  function titleAfter(code2) {
    return markdownSpace(code2) ? factorySpace(effects, titleAfterOptionalWhitespace, "whitespace")(code2) : titleAfterOptionalWhitespace(code2);
  }
  function titleAfterOptionalWhitespace(code2) {
    return code2 === null || markdownLineEnding(code2) ? ok3(code2) : nok(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/hard-break-escape.js
var hardBreakEscape = {
  name: "hardBreakEscape",
  tokenize: tokenizeHardBreakEscape
};
function tokenizeHardBreakEscape(effects, ok3, nok) {
  return start;
  function start(code2) {
    effects.enter("hardBreakEscape");
    effects.consume(code2);
    return after;
  }
  function after(code2) {
    if (markdownLineEnding(code2)) {
      effects.exit("hardBreakEscape");
      return ok3(code2);
    }
    return nok(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/heading-atx.js
var headingAtx = {
  name: "headingAtx",
  resolve: resolveHeadingAtx,
  tokenize: tokenizeHeadingAtx
};
function resolveHeadingAtx(events, context) {
  let contentEnd = events.length - 2;
  let contentStart = 3;
  if (events[contentStart][1].type === "whitespace") {
    contentStart += 2;
  }
  if (contentEnd - 2 > contentStart && events[contentEnd][1].type === "whitespace") {
    contentEnd -= 2;
  }
  if (events[contentEnd][1].type === "atxHeadingSequence" && (contentStart === contentEnd - 1 || contentEnd - 4 > contentStart && events[contentEnd - 2][1].type === "whitespace")) {
    contentEnd -= contentStart + 1 === contentEnd ? 2 : 4;
  }
  if (contentEnd > contentStart) {
    const content3 = {
      type: "atxHeadingText",
      start: events[contentStart][1].start,
      end: events[contentEnd][1].end
    };
    const text4 = {
      type: "chunkText",
      start: events[contentStart][1].start,
      end: events[contentEnd][1].end,
      contentType: "text"
    };
    splice(events, contentStart, contentEnd - contentStart + 1, [["enter", content3, context], ["enter", text4, context], ["exit", text4, context], ["exit", content3, context]]);
  }
  return events;
}
function tokenizeHeadingAtx(effects, ok3, nok) {
  let size2 = 0;
  return start;
  function start(code2) {
    effects.enter("atxHeading");
    return before(code2);
  }
  function before(code2) {
    effects.enter("atxHeadingSequence");
    return sequenceOpen(code2);
  }
  function sequenceOpen(code2) {
    if (code2 === 35 && size2++ < 6) {
      effects.consume(code2);
      return sequenceOpen;
    }
    if (code2 === null || markdownLineEndingOrSpace(code2)) {
      effects.exit("atxHeadingSequence");
      return atBreak(code2);
    }
    return nok(code2);
  }
  function atBreak(code2) {
    if (code2 === 35) {
      effects.enter("atxHeadingSequence");
      return sequenceFurther(code2);
    }
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("atxHeading");
      return ok3(code2);
    }
    if (markdownSpace(code2)) {
      return factorySpace(effects, atBreak, "whitespace")(code2);
    }
    effects.enter("atxHeadingText");
    return data(code2);
  }
  function sequenceFurther(code2) {
    if (code2 === 35) {
      effects.consume(code2);
      return sequenceFurther;
    }
    effects.exit("atxHeadingSequence");
    return atBreak(code2);
  }
  function data(code2) {
    if (code2 === null || code2 === 35 || markdownLineEndingOrSpace(code2)) {
      effects.exit("atxHeadingText");
      return atBreak(code2);
    }
    effects.consume(code2);
    return data;
  }
}

// node_modules/micromark-util-html-tag-name/index.js
var htmlBlockNames = [
  "address",
  "article",
  "aside",
  "base",
  "basefont",
  "blockquote",
  "body",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hr",
  "html",
  "iframe",
  "legend",
  "li",
  "link",
  "main",
  "menu",
  "menuitem",
  "nav",
  "noframes",
  "ol",
  "optgroup",
  "option",
  "p",
  "param",
  "search",
  "section",
  "summary",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul"
];
var htmlRawNames = ["pre", "script", "style", "textarea"];

// node_modules/micromark-core-commonmark/lib/html-flow.js
var htmlFlow = {
  concrete: true,
  name: "htmlFlow",
  resolveTo: resolveToHtmlFlow,
  tokenize: tokenizeHtmlFlow
};
var blankLineBefore = {
  partial: true,
  tokenize: tokenizeBlankLineBefore
};
function resolveToHtmlFlow(events) {
  let index2 = events.length;
  while (index2--) {
    if (events[index2][0] === "enter" && events[index2][1].type === "htmlFlow") {
      break;
    }
  }
  if (index2 > 1 && events[index2 - 2][1].type === "linePrefix") {
    events[index2][1].start = events[index2 - 2][1].start;
    events[index2 + 1][1].start = events[index2 - 2][1].start;
    events.splice(index2 - 2, 2);
  }
  return events;
}
function tokenizeHtmlFlow(effects, ok3, nok) {
  const self = this;
  let marker;
  let closingTag;
  let buffer;
  let index2;
  let markerB;
  return start;
  function start(code2) {
    return before(code2);
  }
  function before(code2) {
    effects.enter("htmlFlow");
    effects.enter("htmlFlowData");
    effects.consume(code2);
    return open;
  }
  function open(code2) {
    if (code2 === 33) {
      effects.consume(code2);
      return declarationOpen;
    }
    if (code2 === 47) {
      effects.consume(code2);
      closingTag = true;
      return tagCloseStart;
    }
    if (code2 === 63) {
      effects.consume(code2);
      marker = 3;
      return self.interrupt ? ok3 : continuationDeclarationInside;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      buffer = String.fromCharCode(code2);
      return tagName;
    }
    return nok(code2);
  }
  function declarationOpen(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      marker = 2;
      return commentOpenInside;
    }
    if (code2 === 91) {
      effects.consume(code2);
      marker = 5;
      index2 = 0;
      return cdataOpenInside;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      marker = 4;
      return self.interrupt ? ok3 : continuationDeclarationInside;
    }
    return nok(code2);
  }
  function commentOpenInside(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return self.interrupt ? ok3 : continuationDeclarationInside;
    }
    return nok(code2);
  }
  function cdataOpenInside(code2) {
    const value = "CDATA[";
    if (code2 === value.charCodeAt(index2++)) {
      effects.consume(code2);
      if (index2 === value.length) {
        return self.interrupt ? ok3 : continuation;
      }
      return cdataOpenInside;
    }
    return nok(code2);
  }
  function tagCloseStart(code2) {
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      buffer = String.fromCharCode(code2);
      return tagName;
    }
    return nok(code2);
  }
  function tagName(code2) {
    if (code2 === null || code2 === 47 || code2 === 62 || markdownLineEndingOrSpace(code2)) {
      const slash = code2 === 47;
      const name = buffer.toLowerCase();
      if (!slash && !closingTag && htmlRawNames.includes(name)) {
        marker = 1;
        return self.interrupt ? ok3(code2) : continuation(code2);
      }
      if (htmlBlockNames.includes(buffer.toLowerCase())) {
        marker = 6;
        if (slash) {
          effects.consume(code2);
          return basicSelfClosing;
        }
        return self.interrupt ? ok3(code2) : continuation(code2);
      }
      marker = 7;
      return self.interrupt && !self.parser.lazy[self.now().line] ? nok(code2) : closingTag ? completeClosingTagAfter(code2) : completeAttributeNameBefore(code2);
    }
    if (code2 === 45 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      buffer += String.fromCharCode(code2);
      return tagName;
    }
    return nok(code2);
  }
  function basicSelfClosing(code2) {
    if (code2 === 62) {
      effects.consume(code2);
      return self.interrupt ? ok3 : continuation;
    }
    return nok(code2);
  }
  function completeClosingTagAfter(code2) {
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeClosingTagAfter;
    }
    return completeEnd(code2);
  }
  function completeAttributeNameBefore(code2) {
    if (code2 === 47) {
      effects.consume(code2);
      return completeEnd;
    }
    if (code2 === 58 || code2 === 95 || asciiAlpha(code2)) {
      effects.consume(code2);
      return completeAttributeName;
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeAttributeNameBefore;
    }
    return completeEnd(code2);
  }
  function completeAttributeName(code2) {
    if (code2 === 45 || code2 === 46 || code2 === 58 || code2 === 95 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      return completeAttributeName;
    }
    return completeAttributeNameAfter(code2);
  }
  function completeAttributeNameAfter(code2) {
    if (code2 === 61) {
      effects.consume(code2);
      return completeAttributeValueBefore;
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeAttributeNameAfter;
    }
    return completeAttributeNameBefore(code2);
  }
  function completeAttributeValueBefore(code2) {
    if (code2 === null || code2 === 60 || code2 === 61 || code2 === 62 || code2 === 96) {
      return nok(code2);
    }
    if (code2 === 34 || code2 === 39) {
      effects.consume(code2);
      markerB = code2;
      return completeAttributeValueQuoted;
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeAttributeValueBefore;
    }
    return completeAttributeValueUnquoted(code2);
  }
  function completeAttributeValueQuoted(code2) {
    if (code2 === markerB) {
      effects.consume(code2);
      markerB = null;
      return completeAttributeValueQuotedAfter;
    }
    if (code2 === null || markdownLineEnding(code2)) {
      return nok(code2);
    }
    effects.consume(code2);
    return completeAttributeValueQuoted;
  }
  function completeAttributeValueUnquoted(code2) {
    if (code2 === null || code2 === 34 || code2 === 39 || code2 === 47 || code2 === 60 || code2 === 61 || code2 === 62 || code2 === 96 || markdownLineEndingOrSpace(code2)) {
      return completeAttributeNameAfter(code2);
    }
    effects.consume(code2);
    return completeAttributeValueUnquoted;
  }
  function completeAttributeValueQuotedAfter(code2) {
    if (code2 === 47 || code2 === 62 || markdownSpace(code2)) {
      return completeAttributeNameBefore(code2);
    }
    return nok(code2);
  }
  function completeEnd(code2) {
    if (code2 === 62) {
      effects.consume(code2);
      return completeAfter;
    }
    return nok(code2);
  }
  function completeAfter(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return continuation(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeAfter;
    }
    return nok(code2);
  }
  function continuation(code2) {
    if (code2 === 45 && marker === 2) {
      effects.consume(code2);
      return continuationCommentInside;
    }
    if (code2 === 60 && marker === 1) {
      effects.consume(code2);
      return continuationRawTagOpen;
    }
    if (code2 === 62 && marker === 4) {
      effects.consume(code2);
      return continuationClose;
    }
    if (code2 === 63 && marker === 3) {
      effects.consume(code2);
      return continuationDeclarationInside;
    }
    if (code2 === 93 && marker === 5) {
      effects.consume(code2);
      return continuationCdataInside;
    }
    if (markdownLineEnding(code2) && (marker === 6 || marker === 7)) {
      effects.exit("htmlFlowData");
      return effects.check(blankLineBefore, continuationAfter, continuationStart)(code2);
    }
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("htmlFlowData");
      return continuationStart(code2);
    }
    effects.consume(code2);
    return continuation;
  }
  function continuationStart(code2) {
    return effects.check(nonLazyContinuation, continuationStartNonLazy, continuationAfter)(code2);
  }
  function continuationStartNonLazy(code2) {
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return continuationBefore;
  }
  function continuationBefore(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return continuationStart(code2);
    }
    effects.enter("htmlFlowData");
    return continuation(code2);
  }
  function continuationCommentInside(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return continuationDeclarationInside;
    }
    return continuation(code2);
  }
  function continuationRawTagOpen(code2) {
    if (code2 === 47) {
      effects.consume(code2);
      buffer = "";
      return continuationRawEndTag;
    }
    return continuation(code2);
  }
  function continuationRawEndTag(code2) {
    if (code2 === 62) {
      const name = buffer.toLowerCase();
      if (htmlRawNames.includes(name)) {
        effects.consume(code2);
        return continuationClose;
      }
      return continuation(code2);
    }
    if (asciiAlpha(code2) && buffer.length < 8) {
      effects.consume(code2);
      buffer += String.fromCharCode(code2);
      return continuationRawEndTag;
    }
    return continuation(code2);
  }
  function continuationCdataInside(code2) {
    if (code2 === 93) {
      effects.consume(code2);
      return continuationDeclarationInside;
    }
    return continuation(code2);
  }
  function continuationDeclarationInside(code2) {
    if (code2 === 62) {
      effects.consume(code2);
      return continuationClose;
    }
    if (code2 === 45 && marker === 2) {
      effects.consume(code2);
      return continuationDeclarationInside;
    }
    return continuation(code2);
  }
  function continuationClose(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("htmlFlowData");
      return continuationAfter(code2);
    }
    effects.consume(code2);
    return continuationClose;
  }
  function continuationAfter(code2) {
    effects.exit("htmlFlow");
    return ok3(code2);
  }
}
function tokenizeBlankLineBefore(effects, ok3, nok) {
  return start;
  function start(code2) {
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return effects.attempt(blankLine, ok3, nok);
  }
}

// node_modules/micromark-core-commonmark/lib/html-text.js
var htmlText = {
  name: "htmlText",
  tokenize: tokenizeHtmlText
};
function tokenizeHtmlText(effects, ok3, nok) {
  const self = this;
  let marker;
  let index2;
  let returnState;
  return start;
  function start(code2) {
    effects.enter("htmlText");
    effects.enter("htmlTextData");
    effects.consume(code2);
    return open;
  }
  function open(code2) {
    if (code2 === 33) {
      effects.consume(code2);
      return declarationOpen;
    }
    if (code2 === 47) {
      effects.consume(code2);
      return tagCloseStart;
    }
    if (code2 === 63) {
      effects.consume(code2);
      return instruction;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return tagOpen;
    }
    return nok(code2);
  }
  function declarationOpen(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return commentOpenInside;
    }
    if (code2 === 91) {
      effects.consume(code2);
      index2 = 0;
      return cdataOpenInside;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return declaration;
    }
    return nok(code2);
  }
  function commentOpenInside(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return commentEnd;
    }
    return nok(code2);
  }
  function comment(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (code2 === 45) {
      effects.consume(code2);
      return commentClose;
    }
    if (markdownLineEnding(code2)) {
      returnState = comment;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return comment;
  }
  function commentClose(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return commentEnd;
    }
    return comment(code2);
  }
  function commentEnd(code2) {
    return code2 === 62 ? end(code2) : code2 === 45 ? commentClose(code2) : comment(code2);
  }
  function cdataOpenInside(code2) {
    const value = "CDATA[";
    if (code2 === value.charCodeAt(index2++)) {
      effects.consume(code2);
      return index2 === value.length ? cdata : cdataOpenInside;
    }
    return nok(code2);
  }
  function cdata(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (code2 === 93) {
      effects.consume(code2);
      return cdataClose;
    }
    if (markdownLineEnding(code2)) {
      returnState = cdata;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return cdata;
  }
  function cdataClose(code2) {
    if (code2 === 93) {
      effects.consume(code2);
      return cdataEnd;
    }
    return cdata(code2);
  }
  function cdataEnd(code2) {
    if (code2 === 62) {
      return end(code2);
    }
    if (code2 === 93) {
      effects.consume(code2);
      return cdataEnd;
    }
    return cdata(code2);
  }
  function declaration(code2) {
    if (code2 === null || code2 === 62) {
      return end(code2);
    }
    if (markdownLineEnding(code2)) {
      returnState = declaration;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return declaration;
  }
  function instruction(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (code2 === 63) {
      effects.consume(code2);
      return instructionClose;
    }
    if (markdownLineEnding(code2)) {
      returnState = instruction;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return instruction;
  }
  function instructionClose(code2) {
    return code2 === 62 ? end(code2) : instruction(code2);
  }
  function tagCloseStart(code2) {
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return tagClose;
    }
    return nok(code2);
  }
  function tagClose(code2) {
    if (code2 === 45 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      return tagClose;
    }
    return tagCloseBetween(code2);
  }
  function tagCloseBetween(code2) {
    if (markdownLineEnding(code2)) {
      returnState = tagCloseBetween;
      return lineEndingBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return tagCloseBetween;
    }
    return end(code2);
  }
  function tagOpen(code2) {
    if (code2 === 45 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      return tagOpen;
    }
    if (code2 === 47 || code2 === 62 || markdownLineEndingOrSpace(code2)) {
      return tagOpenBetween(code2);
    }
    return nok(code2);
  }
  function tagOpenBetween(code2) {
    if (code2 === 47) {
      effects.consume(code2);
      return end;
    }
    if (code2 === 58 || code2 === 95 || asciiAlpha(code2)) {
      effects.consume(code2);
      return tagOpenAttributeName;
    }
    if (markdownLineEnding(code2)) {
      returnState = tagOpenBetween;
      return lineEndingBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return tagOpenBetween;
    }
    return end(code2);
  }
  function tagOpenAttributeName(code2) {
    if (code2 === 45 || code2 === 46 || code2 === 58 || code2 === 95 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      return tagOpenAttributeName;
    }
    return tagOpenAttributeNameAfter(code2);
  }
  function tagOpenAttributeNameAfter(code2) {
    if (code2 === 61) {
      effects.consume(code2);
      return tagOpenAttributeValueBefore;
    }
    if (markdownLineEnding(code2)) {
      returnState = tagOpenAttributeNameAfter;
      return lineEndingBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return tagOpenAttributeNameAfter;
    }
    return tagOpenBetween(code2);
  }
  function tagOpenAttributeValueBefore(code2) {
    if (code2 === null || code2 === 60 || code2 === 61 || code2 === 62 || code2 === 96) {
      return nok(code2);
    }
    if (code2 === 34 || code2 === 39) {
      effects.consume(code2);
      marker = code2;
      return tagOpenAttributeValueQuoted;
    }
    if (markdownLineEnding(code2)) {
      returnState = tagOpenAttributeValueBefore;
      return lineEndingBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return tagOpenAttributeValueBefore;
    }
    effects.consume(code2);
    return tagOpenAttributeValueUnquoted;
  }
  function tagOpenAttributeValueQuoted(code2) {
    if (code2 === marker) {
      effects.consume(code2);
      marker = void 0;
      return tagOpenAttributeValueQuotedAfter;
    }
    if (code2 === null) {
      return nok(code2);
    }
    if (markdownLineEnding(code2)) {
      returnState = tagOpenAttributeValueQuoted;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return tagOpenAttributeValueQuoted;
  }
  function tagOpenAttributeValueUnquoted(code2) {
    if (code2 === null || code2 === 34 || code2 === 39 || code2 === 60 || code2 === 61 || code2 === 96) {
      return nok(code2);
    }
    if (code2 === 47 || code2 === 62 || markdownLineEndingOrSpace(code2)) {
      return tagOpenBetween(code2);
    }
    effects.consume(code2);
    return tagOpenAttributeValueUnquoted;
  }
  function tagOpenAttributeValueQuotedAfter(code2) {
    if (code2 === 47 || code2 === 62 || markdownLineEndingOrSpace(code2)) {
      return tagOpenBetween(code2);
    }
    return nok(code2);
  }
  function end(code2) {
    if (code2 === 62) {
      effects.consume(code2);
      effects.exit("htmlTextData");
      effects.exit("htmlText");
      return ok3;
    }
    return nok(code2);
  }
  function lineEndingBefore(code2) {
    effects.exit("htmlTextData");
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return lineEndingAfter;
  }
  function lineEndingAfter(code2) {
    return markdownSpace(code2) ? factorySpace(effects, lineEndingAfterPrefix, "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2) : lineEndingAfterPrefix(code2);
  }
  function lineEndingAfterPrefix(code2) {
    effects.enter("htmlTextData");
    return returnState(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/label-end.js
var labelEnd = {
  name: "labelEnd",
  resolveAll: resolveAllLabelEnd,
  resolveTo: resolveToLabelEnd,
  tokenize: tokenizeLabelEnd
};
var resourceConstruct = {
  tokenize: tokenizeResource
};
var referenceFullConstruct = {
  tokenize: tokenizeReferenceFull
};
var referenceCollapsedConstruct = {
  tokenize: tokenizeReferenceCollapsed
};
function resolveAllLabelEnd(events) {
  let index2 = -1;
  const newEvents = [];
  while (++index2 < events.length) {
    const token = events[index2][1];
    newEvents.push(events[index2]);
    if (token.type === "labelImage" || token.type === "labelLink" || token.type === "labelEnd") {
      const offset = token.type === "labelImage" ? 4 : 2;
      token.type = "data";
      index2 += offset;
    }
  }
  if (events.length !== newEvents.length) {
    splice(events, 0, events.length, newEvents);
  }
  return events;
}
function resolveToLabelEnd(events, context) {
  let index2 = events.length;
  let offset = 0;
  let open;
  let close;
  let media;
  while (index2--) {
    const token = events[index2][1];
    if (open) {
      if (token.type === "link" || token.type === "labelLink" && token._inactive) {
        break;
      }
      if (events[index2][0] === "enter" && token.type === "labelLink") {
        token._inactive = true;
      }
    } else if (close) {
      if (events[index2][0] === "enter" && (token.type === "labelImage" || token.type === "labelLink") && !token._balanced) {
        open = index2;
        if (token.type !== "labelLink") {
          offset = 2;
          break;
        }
      }
    } else if (token.type === "labelEnd") {
      close = index2;
    }
  }
  const group = {
    type: events[open][1].type === "labelLink" ? "link" : "image",
    start: {
      ...events[open][1].start
    },
    end: {
      ...events[events.length - 1][1].end
    }
  };
  const label2 = {
    type: "label",
    start: {
      ...events[open][1].start
    },
    end: {
      ...events[close][1].end
    }
  };
  const text4 = {
    type: "labelText",
    start: {
      ...events[open + offset + 2][1].end
    },
    end: {
      ...events[close - 2][1].start
    }
  };
  media = [["enter", group, context], ["enter", label2, context]];
  media = push(media, events.slice(open + 1, open + offset + 3));
  media = push(media, [["enter", text4, context]]);
  media = push(media, resolveAll(context.parser.constructs.insideSpan.null, events.slice(open + offset + 4, close - 3), context));
  media = push(media, [["exit", text4, context], events[close - 2], events[close - 1], ["exit", label2, context]]);
  media = push(media, events.slice(close + 1));
  media = push(media, [["exit", group, context]]);
  splice(events, open, events.length, media);
  return events;
}
function tokenizeLabelEnd(effects, ok3, nok) {
  const self = this;
  const labelStarts = self._labelStarts;
  let labelStart;
  let defined;
  if (labelStarts) {
    while (labelStarts.length > 0 && labelStarts[labelStarts.length - 1]._balanced) {
      labelStarts.pop();
    }
    labelStart = labelStarts[labelStarts.length - 1];
  }
  return start;
  function start(code2) {
    if (!labelStart) {
      return nok(code2);
    }
    if (labelStart._inactive) {
      return labelEndNok(code2);
    }
    defined = self.parser.defined.includes(normalizeIdentifier(self.sliceSerialize({
      start: labelStart.end,
      end: self.now()
    })));
    effects.enter("labelEnd");
    effects.enter("labelMarker");
    effects.consume(code2);
    effects.exit("labelMarker");
    effects.exit("labelEnd");
    return after;
  }
  function after(code2) {
    if (code2 === 40) {
      return effects.attempt(resourceConstruct, labelEndOk, defined ? labelEndOk : labelEndNok)(code2);
    }
    if (code2 === 91) {
      return effects.attempt(referenceFullConstruct, labelEndOk, defined ? referenceNotFull : labelEndNok)(code2);
    }
    return defined ? labelEndOk(code2) : labelEndNok(code2);
  }
  function referenceNotFull(code2) {
    return effects.attempt(referenceCollapsedConstruct, labelEndOk, labelEndNok)(code2);
  }
  function labelEndOk(code2) {
    labelStarts.pop();
    return ok3(code2);
  }
  function labelEndNok(code2) {
    labelStart._balanced = true;
    return nok(code2);
  }
}
function tokenizeResource(effects, ok3, nok) {
  return resourceStart;
  function resourceStart(code2) {
    effects.enter("resource");
    effects.enter("resourceMarker");
    effects.consume(code2);
    effects.exit("resourceMarker");
    return resourceBefore;
  }
  function resourceBefore(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, resourceOpen)(code2) : resourceOpen(code2);
  }
  function resourceOpen(code2) {
    if (code2 === 41) {
      return resourceEnd(code2);
    }
    return factoryDestination(effects, resourceDestinationAfter, resourceDestinationMissing, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(code2);
  }
  function resourceDestinationAfter(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, resourceBetween)(code2) : resourceEnd(code2);
  }
  function resourceDestinationMissing(code2) {
    return nok(code2);
  }
  function resourceBetween(code2) {
    if (code2 === 34 || code2 === 39 || code2 === 40) {
      return factoryTitle(effects, resourceTitleAfter, nok, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(code2);
    }
    return resourceEnd(code2);
  }
  function resourceTitleAfter(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, resourceEnd)(code2) : resourceEnd(code2);
  }
  function resourceEnd(code2) {
    if (code2 === 41) {
      effects.enter("resourceMarker");
      effects.consume(code2);
      effects.exit("resourceMarker");
      effects.exit("resource");
      return ok3;
    }
    return nok(code2);
  }
}
function tokenizeReferenceFull(effects, ok3, nok) {
  const self = this;
  return referenceFull;
  function referenceFull(code2) {
    return factoryLabel.call(self, effects, referenceFullAfter, referenceFullMissing, "reference", "referenceMarker", "referenceString")(code2);
  }
  function referenceFullAfter(code2) {
    return self.parser.defined.includes(normalizeIdentifier(self.sliceSerialize(self.events[self.events.length - 1][1]).slice(1, -1))) ? ok3(code2) : nok(code2);
  }
  function referenceFullMissing(code2) {
    return nok(code2);
  }
}
function tokenizeReferenceCollapsed(effects, ok3, nok) {
  return referenceCollapsedStart;
  function referenceCollapsedStart(code2) {
    effects.enter("reference");
    effects.enter("referenceMarker");
    effects.consume(code2);
    effects.exit("referenceMarker");
    return referenceCollapsedOpen;
  }
  function referenceCollapsedOpen(code2) {
    if (code2 === 93) {
      effects.enter("referenceMarker");
      effects.consume(code2);
      effects.exit("referenceMarker");
      effects.exit("reference");
      return ok3;
    }
    return nok(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/label-start-image.js
var labelStartImage = {
  name: "labelStartImage",
  resolveAll: labelEnd.resolveAll,
  tokenize: tokenizeLabelStartImage
};
function tokenizeLabelStartImage(effects, ok3, nok) {
  const self = this;
  let labelImage;
  return start;
  function start(code2) {
    effects.enter("labelImage");
    effects.enter("labelImageMarker");
    effects.consume(code2);
    effects.exit("labelImageMarker");
    return open;
  }
  function open(code2) {
    if (code2 === 91) {
      effects.enter("labelMarker");
      effects.consume(code2);
      effects.exit("labelMarker");
      labelImage = effects.exit("labelImage");
      return after;
    }
    return nok(code2);
  }
  function after(code2) {
    if (code2 === 94 && "_hiddenFootnoteSupport" in self.parser.constructs) {
      return nok(code2);
    }
    self._labelStarts = self._labelStarts || [];
    self._labelStarts.push(labelImage);
    return ok3(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/label-start-link.js
var labelStartLink = {
  name: "labelStartLink",
  resolveAll: labelEnd.resolveAll,
  tokenize: tokenizeLabelStartLink
};
function tokenizeLabelStartLink(effects, ok3, nok) {
  const self = this;
  let labelLink;
  return start;
  function start(code2) {
    effects.enter("labelLink");
    effects.enter("labelMarker");
    effects.consume(code2);
    effects.exit("labelMarker");
    labelLink = effects.exit("labelLink");
    return after;
  }
  function after(code2) {
    if (code2 === 94 && "_hiddenFootnoteSupport" in self.parser.constructs) {
      return nok(code2);
    }
    self._labelStarts = self._labelStarts || [];
    self._labelStarts.push(labelLink);
    return ok3(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/line-ending.js
var lineEnding = {
  name: "lineEnding",
  tokenize: tokenizeLineEnding
};
function tokenizeLineEnding(effects, ok3) {
  return start;
  function start(code2) {
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return factorySpace(effects, ok3, "linePrefix");
  }
}

// node_modules/micromark-core-commonmark/lib/thematic-break.js
var thematicBreak = {
  name: "thematicBreak",
  tokenize: tokenizeThematicBreak
};
function tokenizeThematicBreak(effects, ok3, nok) {
  let size2 = 0;
  let marker;
  return start;
  function start(code2) {
    effects.enter("thematicBreak");
    return before(code2);
  }
  function before(code2) {
    marker = code2;
    return atBreak(code2);
  }
  function atBreak(code2) {
    if (code2 === marker) {
      effects.enter("thematicBreakSequence");
      return sequence(code2);
    }
    if (size2 >= 3 && (code2 === null || markdownLineEnding(code2))) {
      effects.exit("thematicBreak");
      return ok3(code2);
    }
    return nok(code2);
  }
  function sequence(code2) {
    if (code2 === marker) {
      effects.consume(code2);
      size2++;
      return sequence;
    }
    effects.exit("thematicBreakSequence");
    return markdownSpace(code2) ? factorySpace(effects, atBreak, "whitespace")(code2) : atBreak(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/list.js
var list = {
  continuation: {
    tokenize: tokenizeListContinuation
  },
  exit: tokenizeListEnd,
  name: "list",
  tokenize: tokenizeListStart
};
var listItemPrefixWhitespaceConstruct = {
  partial: true,
  tokenize: tokenizeListItemPrefixWhitespace
};
var indentConstruct = {
  partial: true,
  tokenize: tokenizeIndent
};
function tokenizeListStart(effects, ok3, nok) {
  const self = this;
  const tail = self.events[self.events.length - 1];
  let initialSize = tail && tail[1].type === "linePrefix" ? tail[2].sliceSerialize(tail[1], true).length : 0;
  let size2 = 0;
  return start;
  function start(code2) {
    const kind2 = self.containerState.type || (code2 === 42 || code2 === 43 || code2 === 45 ? "listUnordered" : "listOrdered");
    if (kind2 === "listUnordered" ? !self.containerState.marker || code2 === self.containerState.marker : asciiDigit(code2)) {
      if (!self.containerState.type) {
        self.containerState.type = kind2;
        effects.enter(kind2, {
          _container: true
        });
      }
      if (kind2 === "listUnordered") {
        effects.enter("listItemPrefix");
        return code2 === 42 || code2 === 45 ? effects.check(thematicBreak, nok, atMarker)(code2) : atMarker(code2);
      }
      if (!self.interrupt || code2 === 49) {
        effects.enter("listItemPrefix");
        effects.enter("listItemValue");
        return inside(code2);
      }
    }
    return nok(code2);
  }
  function inside(code2) {
    if (asciiDigit(code2) && ++size2 < 10) {
      effects.consume(code2);
      return inside;
    }
    if ((!self.interrupt || size2 < 2) && (self.containerState.marker ? code2 === self.containerState.marker : code2 === 41 || code2 === 46)) {
      effects.exit("listItemValue");
      return atMarker(code2);
    }
    return nok(code2);
  }
  function atMarker(code2) {
    effects.enter("listItemMarker");
    effects.consume(code2);
    effects.exit("listItemMarker");
    self.containerState.marker = self.containerState.marker || code2;
    return effects.check(
      blankLine,
      // Can’t be empty when interrupting.
      self.interrupt ? nok : onBlank,
      effects.attempt(listItemPrefixWhitespaceConstruct, endOfPrefix, otherPrefix)
    );
  }
  function onBlank(code2) {
    self.containerState.initialBlankLine = true;
    initialSize++;
    return endOfPrefix(code2);
  }
  function otherPrefix(code2) {
    if (markdownSpace(code2)) {
      effects.enter("listItemPrefixWhitespace");
      effects.consume(code2);
      effects.exit("listItemPrefixWhitespace");
      return endOfPrefix;
    }
    return nok(code2);
  }
  function endOfPrefix(code2) {
    self.containerState.size = initialSize + self.sliceSerialize(effects.exit("listItemPrefix"), true).length;
    return ok3(code2);
  }
}
function tokenizeListContinuation(effects, ok3, nok) {
  const self = this;
  self.containerState._closeFlow = void 0;
  return effects.check(blankLine, onBlank, notBlank);
  function onBlank(code2) {
    self.containerState.furtherBlankLines = self.containerState.furtherBlankLines || self.containerState.initialBlankLine;
    return factorySpace(effects, ok3, "listItemIndent", self.containerState.size + 1)(code2);
  }
  function notBlank(code2) {
    if (self.containerState.furtherBlankLines || !markdownSpace(code2)) {
      self.containerState.furtherBlankLines = void 0;
      self.containerState.initialBlankLine = void 0;
      return notInCurrentItem(code2);
    }
    self.containerState.furtherBlankLines = void 0;
    self.containerState.initialBlankLine = void 0;
    return effects.attempt(indentConstruct, ok3, notInCurrentItem)(code2);
  }
  function notInCurrentItem(code2) {
    self.containerState._closeFlow = true;
    self.interrupt = void 0;
    return factorySpace(effects, effects.attempt(list, ok3, nok), "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2);
  }
}
function tokenizeIndent(effects, ok3, nok) {
  const self = this;
  return factorySpace(effects, afterPrefix, "listItemIndent", self.containerState.size + 1);
  function afterPrefix(code2) {
    const tail = self.events[self.events.length - 1];
    return tail && tail[1].type === "listItemIndent" && tail[2].sliceSerialize(tail[1], true).length === self.containerState.size ? ok3(code2) : nok(code2);
  }
}
function tokenizeListEnd(effects) {
  effects.exit(this.containerState.type);
}
function tokenizeListItemPrefixWhitespace(effects, ok3, nok) {
  const self = this;
  return factorySpace(effects, afterPrefix, "listItemPrefixWhitespace", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4 + 1);
  function afterPrefix(code2) {
    const tail = self.events[self.events.length - 1];
    return !markdownSpace(code2) && tail && tail[1].type === "listItemPrefixWhitespace" ? ok3(code2) : nok(code2);
  }
}

// node_modules/micromark-core-commonmark/lib/setext-underline.js
var setextUnderline = {
  name: "setextUnderline",
  resolveTo: resolveToSetextUnderline,
  tokenize: tokenizeSetextUnderline
};
function resolveToSetextUnderline(events, context) {
  const editMap = new EditMap();
  let index2 = events.length;
  let content3;
  let text4;
  let definition2;
  while (index2--) {
    if (events[index2][0] === "enter") {
      if (events[index2][1].type === "content") {
        content3 = index2;
        break;
      }
      if (events[index2][1].type === "paragraph") {
        text4 = index2;
      }
    } else {
      if (events[index2][1].type === "content") {
        editMap.add(index2, 1, []);
      }
      if (!definition2 && events[index2][1].type === "definition") {
        definition2 = index2;
      }
    }
  }
  const heading = {
    type: "setextHeading",
    start: {
      ...events[content3][1].start
    },
    end: {
      ...events[events.length - 1][1].end
    }
  };
  events[text4][1].type = "setextHeadingText";
  if (definition2) {
    editMap.add(text4, 0, [["enter", heading, context]]);
    editMap.add(definition2 + 1, 0, [["exit", events[content3][1], context]]);
    events[content3][1].end = {
      ...events[definition2][1].end
    };
  } else {
    events[content3][1] = heading;
  }
  editMap.add(events.length, 0, [["exit", heading, context]]);
  editMap.consume(events);
  return events;
}
function tokenizeSetextUnderline(effects, ok3, nok) {
  const self = this;
  let marker;
  return start;
  function start(code2) {
    let index2 = self.events.length;
    let paragraph;
    while (index2--) {
      if (self.events[index2][1].type !== "lineEnding" && self.events[index2][1].type !== "linePrefix" && self.events[index2][1].type !== "content") {
        paragraph = self.events[index2][1].type === "paragraph";
        break;
      }
    }
    if (!self.parser.lazy[self.now().line] && (self.interrupt || paragraph)) {
      effects.enter("setextHeadingLine");
      marker = code2;
      return before(code2);
    }
    return nok(code2);
  }
  function before(code2) {
    effects.enter("setextHeadingLineSequence");
    return inside(code2);
  }
  function inside(code2) {
    if (code2 === marker) {
      effects.consume(code2);
      return inside;
    }
    effects.exit("setextHeadingLineSequence");
    return markdownSpace(code2) ? factorySpace(effects, after, "lineSuffix")(code2) : after(code2);
  }
  function after(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("setextHeadingLine");
      return ok3(code2);
    }
    return nok(code2);
  }
}

// node_modules/micromark/lib/initialize/flow.js
var flow = {
  tokenize: initializeFlow
};
function initializeFlow(effects) {
  const self = this;
  const initial = effects.attempt(
    // Try to parse a blank line.
    blankLine,
    atBlankEnding,
    // Try to parse initial flow (essentially, only code).
    effects.attempt(this.parser.constructs.flowInitial, afterConstruct, factorySpace(effects, effects.attempt(this.parser.constructs.flow, afterConstruct, effects.attempt(content2, afterConstruct)), "linePrefix"))
  );
  return initial;
  function atBlankEnding(code2) {
    if (code2 === null) {
      effects.consume(code2);
      return;
    }
    effects.enter("lineEndingBlank");
    effects.consume(code2);
    effects.exit("lineEndingBlank");
    self.currentConstruct = void 0;
    return initial;
  }
  function afterConstruct(code2) {
    if (code2 === null) {
      effects.consume(code2);
      return;
    }
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    self.currentConstruct = void 0;
    return initial;
  }
}

// node_modules/micromark/lib/initialize/text.js
var resolver = {
  resolveAll: createResolver()
};
var string = initializeFactory("string");
var text = initializeFactory("text");
function initializeFactory(field2) {
  return {
    resolveAll: createResolver(field2 === "text" ? resolveAllLineSuffixes : void 0),
    tokenize: initializeText
  };
  function initializeText(effects) {
    const self = this;
    const constructs2 = this.parser.constructs[field2];
    const text4 = effects.attempt(constructs2, start, notText);
    return start;
    function start(code2) {
      return atBreak(code2) ? text4(code2) : notText(code2);
    }
    function notText(code2) {
      if (code2 === null) {
        effects.consume(code2);
        return;
      }
      effects.enter("data");
      effects.consume(code2);
      return data;
    }
    function data(code2) {
      if (atBreak(code2)) {
        effects.exit("data");
        return text4(code2);
      }
      effects.consume(code2);
      return data;
    }
    function atBreak(code2) {
      if (code2 === null) {
        return true;
      }
      const list2 = constructs2[code2];
      let index2 = -1;
      if (list2) {
        while (++index2 < list2.length) {
          const item = list2[index2];
          if (!item.previous || item.previous.call(self, self.previous)) {
            return true;
          }
        }
      }
      return false;
    }
  }
}
function createResolver(extraResolver) {
  return resolveAllText;
  function resolveAllText(events, context) {
    let index2 = -1;
    let enter;
    while (++index2 <= events.length) {
      if (enter === void 0) {
        if (events[index2] && events[index2][1].type === "data") {
          enter = index2;
          index2++;
        }
      } else if (!events[index2] || events[index2][1].type !== "data") {
        if (index2 !== enter + 2) {
          events[enter][1].end = events[index2 - 1][1].end;
          events.splice(enter + 2, index2 - enter - 2);
          index2 = enter + 2;
        }
        enter = void 0;
      }
    }
    return extraResolver ? extraResolver(events, context) : events;
  }
}
function resolveAllLineSuffixes(events, context) {
  const editMap = new EditMap();
  let eventIndex = 0;
  while (++eventIndex <= events.length) {
    if ((eventIndex === events.length || events[eventIndex][1].type === "lineEnding") && events[eventIndex - 1][1].type === "data") {
      const data = events[eventIndex - 1][1];
      const chunks = context.sliceStream(data);
      let index2 = chunks.length;
      let bufferIndex = -1;
      let size2 = 0;
      let tabs2;
      while (index2--) {
        const chunk = chunks[index2];
        if (typeof chunk === "string") {
          bufferIndex = chunk.length;
          while (chunk.charCodeAt(bufferIndex - 1) === 32) {
            size2++;
            bufferIndex--;
          }
          if (bufferIndex) {
            break;
          }
          bufferIndex = -1;
        } else if (chunk === -2) {
          tabs2 = true;
          size2++;
        } else if (chunk === -1) {
        } else {
          index2++;
          break;
        }
      }
      if (context._contentTypeTextTrailing && eventIndex === events.length) {
        size2 = 0;
      }
      if (size2) {
        const token = {
          type: eventIndex === events.length || tabs2 || size2 < 2 ? "lineSuffix" : "hardBreakTrailing",
          start: {
            _bufferIndex: index2 ? bufferIndex : data.start._bufferIndex + bufferIndex,
            _index: data.start._index + index2,
            line: data.end.line,
            column: data.end.column - size2,
            offset: data.end.offset - size2
          },
          end: {
            ...data.end
          }
        };
        data.end = {
          ...token.start
        };
        if (data.start.offset === data.end.offset) {
          Object.assign(data, token);
        } else {
          editMap.add(eventIndex, 0, [["enter", token, context], ["exit", token, context]]);
        }
      }
      eventIndex++;
    }
  }
  editMap.consume(events);
  return events;
}

// node_modules/micromark/lib/constructs.js
var constructs_exports = {};
__export(constructs_exports, {
  attentionMarkers: () => attentionMarkers,
  contentInitial: () => contentInitial,
  disable: () => disable,
  document: () => document3,
  flow: () => flow2,
  flowInitial: () => flowInitial,
  insideSpan: () => insideSpan,
  string: () => string2,
  text: () => text2
});
var document3 = {
  [42]: list,
  [43]: list,
  [45]: list,
  [48]: list,
  [49]: list,
  [50]: list,
  [51]: list,
  [52]: list,
  [53]: list,
  [54]: list,
  [55]: list,
  [56]: list,
  [57]: list,
  [62]: blockQuote
};
var contentInitial = {
  [91]: definition
};
var flowInitial = {
  [-2]: codeIndented,
  [-1]: codeIndented,
  [32]: codeIndented
};
var flow2 = {
  [35]: headingAtx,
  [42]: thematicBreak,
  [45]: [setextUnderline, thematicBreak],
  [60]: htmlFlow,
  [61]: setextUnderline,
  [95]: thematicBreak,
  [96]: codeFenced,
  [126]: codeFenced
};
var string2 = {
  [38]: characterReference,
  [92]: characterEscape
};
var text2 = {
  [-5]: lineEnding,
  [-4]: lineEnding,
  [-3]: lineEnding,
  [33]: labelStartImage,
  [38]: characterReference,
  [42]: attention,
  [60]: [autolink, htmlText],
  [91]: labelStartLink,
  [92]: [hardBreakEscape, characterEscape],
  [93]: labelEnd,
  [95]: attention,
  [96]: codeText
};
var insideSpan = {
  null: [attention, resolver]
};
var attentionMarkers = {
  null: [42, 95]
};
var disable = {
  null: []
};

// node_modules/micromark/lib/create-tokenizer.js
function createTokenizer(parser, initialize, from) {
  let point3 = {
    _bufferIndex: -1,
    _index: 0,
    line: from && from.line || 1,
    column: from && from.column || 1,
    offset: from && from.offset || 0
  };
  const columnStart = {};
  const resolveAllConstructs = [];
  let chunks = [];
  let stack = [];
  let consumed = true;
  const effects = {
    attempt: constructFactory(onsuccessfulconstruct),
    check: constructFactory(onsuccessfulcheck),
    consume,
    enter,
    exit: exit3,
    interrupt: constructFactory(onsuccessfulcheck, {
      interrupt: true
    })
  };
  const context = {
    code: null,
    containerState: {},
    defineSkip,
    events: [],
    now,
    parser,
    previous: null,
    sliceSerialize,
    sliceStream,
    write
  };
  let state = initialize.tokenize.call(context, effects);
  let expectedCode;
  if (initialize.resolveAll) {
    resolveAllConstructs.push(initialize);
  }
  return context;
  function write(slice) {
    chunks = push(chunks, slice);
    main();
    if (chunks[chunks.length - 1] !== null) {
      return [];
    }
    addResult(initialize, 0);
    context.events = resolveAll(resolveAllConstructs, context.events, context);
    return context.events;
  }
  function sliceSerialize(token, expandTabs) {
    return serializeChunks(sliceStream(token), expandTabs);
  }
  function sliceStream(token) {
    return sliceChunks(chunks, token);
  }
  function now() {
    const {
      _bufferIndex,
      _index,
      line,
      column,
      offset
    } = point3;
    return {
      _bufferIndex,
      _index,
      line,
      column,
      offset
    };
  }
  function defineSkip(value) {
    columnStart[value.line] = value.column;
    accountForPotentialSkip();
  }
  function main() {
    while (point3._index < chunks.length) {
      const chunk = chunks[point3._index];
      if (typeof chunk === "string") {
        const chunkIndex = point3._index;
        if (point3._bufferIndex < 0) {
          point3._bufferIndex = 0;
        }
        while (point3._index === chunkIndex && point3._bufferIndex < chunk.length) {
          go(chunk.charCodeAt(point3._bufferIndex));
        }
      } else {
        go(chunk);
      }
    }
  }
  function go(code2) {
    consumed = void 0;
    expectedCode = code2;
    state = state(code2);
  }
  function consume(code2) {
    if (markdownLineEnding(code2)) {
      point3.line++;
      point3.column = 1;
      point3.offset += code2 === -3 ? 2 : 1;
      accountForPotentialSkip();
    } else if (code2 !== -1) {
      point3.column++;
      point3.offset++;
    }
    if (point3._bufferIndex < 0) {
      point3._index++;
    } else {
      point3._bufferIndex++;
      if (point3._bufferIndex === // Points w/ non-negative `_bufferIndex` reference
      // strings.
      /** @type {string} */
      chunks[point3._index].length) {
        point3._bufferIndex = -1;
        point3._index++;
      }
    }
    context.previous = code2;
    consumed = true;
  }
  function enter(type, fields2) {
    const token = fields2 || {};
    token.type = type;
    token.start = now();
    context.events.push(["enter", token, context]);
    stack.push(token);
    return token;
  }
  function exit3(type) {
    const token = stack.pop();
    token.end = now();
    context.events.push(["exit", token, context]);
    return token;
  }
  function onsuccessfulconstruct(construct, info) {
    addResult(construct, info.from);
  }
  function onsuccessfulcheck(_, info) {
    info.restore();
  }
  function constructFactory(onreturn, fields2) {
    return hook;
    function hook(constructs2, returnState, bogusState) {
      let listOfConstructs;
      let constructIndex;
      let currentConstruct;
      let info;
      return Array.isArray(constructs2) ? (
        /* c8 ignore next 1 */
        handleListOfConstructs(constructs2)
      ) : "tokenize" in constructs2 ? (
        // Looks like a construct.
        handleListOfConstructs([
          /** @type {Construct} */
          constructs2
        ])
      ) : handleMapOfConstructs(constructs2);
      function handleMapOfConstructs(map) {
        return start;
        function start(code2) {
          const left = code2 !== null && map[code2];
          const all2 = code2 !== null && map.null;
          const list2 = [
            // To do: add more extension tests.
            /* c8 ignore next 2 */
            ...Array.isArray(left) ? left : left ? [left] : [],
            ...Array.isArray(all2) ? all2 : all2 ? [all2] : []
          ];
          return handleListOfConstructs(list2)(code2);
        }
      }
      function handleListOfConstructs(list2) {
        listOfConstructs = list2;
        constructIndex = 0;
        if (list2.length === 0) {
          return bogusState;
        }
        return handleConstruct(list2[constructIndex]);
      }
      function handleConstruct(construct) {
        return start;
        function start(code2) {
          info = store();
          currentConstruct = construct;
          if (!construct.partial) {
            context.currentConstruct = construct;
          }
          if (construct.name && context.parser.constructs.disable.null.includes(construct.name)) {
            return nok(code2);
          }
          return construct.tokenize.call(
            // If we do have fields, create an object w/ `context` as its
            // prototype.
            // This allows a “live binding”, which is needed for `interrupt`.
            fields2 ? Object.assign(Object.create(context), fields2) : context,
            effects,
            ok3,
            nok
          )(code2);
        }
      }
      function ok3(code2) {
        consumed = true;
        onreturn(currentConstruct, info);
        return returnState;
      }
      function nok(code2) {
        consumed = true;
        info.restore();
        if (++constructIndex < listOfConstructs.length) {
          return handleConstruct(listOfConstructs[constructIndex]);
        }
        return bogusState;
      }
    }
  }
  function addResult(construct, from2) {
    if (construct.resolveAll && !resolveAllConstructs.includes(construct)) {
      resolveAllConstructs.push(construct);
    }
    if (construct.resolve) {
      splice(context.events, from2, context.events.length - from2, construct.resolve(context.events.slice(from2), context));
    }
    if (construct.resolveTo) {
      context.events = construct.resolveTo(context.events, context);
    }
  }
  function store() {
    const startPoint = now();
    const startPrevious = context.previous;
    const startCurrentConstruct = context.currentConstruct;
    const startEventsIndex = context.events.length;
    const startStack = Array.from(stack);
    return {
      from: startEventsIndex,
      restore
    };
    function restore() {
      point3 = startPoint;
      context.previous = startPrevious;
      context.currentConstruct = startCurrentConstruct;
      context.events.length = startEventsIndex;
      stack = startStack;
      accountForPotentialSkip();
    }
  }
  function accountForPotentialSkip() {
    if (point3.line in columnStart && point3.column < 2) {
      point3.column = columnStart[point3.line];
      point3.offset += columnStart[point3.line] - 1;
    }
  }
}
function sliceChunks(chunks, token) {
  const startIndex = token.start._index;
  const startBufferIndex = token.start._bufferIndex;
  const endIndex = token.end._index;
  const endBufferIndex = token.end._bufferIndex;
  let view;
  if (startIndex === endIndex) {
    view = [chunks[startIndex].slice(startBufferIndex, endBufferIndex)];
  } else {
    view = chunks.slice(startIndex, endIndex);
    if (startBufferIndex > -1) {
      const head2 = view[0];
      if (typeof head2 === "string") {
        view[0] = head2.slice(startBufferIndex);
      } else {
        view.shift();
      }
    }
    if (endBufferIndex > 0) {
      view.push(chunks[endIndex].slice(0, endBufferIndex));
    }
  }
  return view;
}
function serializeChunks(chunks, expandTabs) {
  let index2 = -1;
  const result = [];
  let atTab;
  while (++index2 < chunks.length) {
    const chunk = chunks[index2];
    let value;
    if (typeof chunk === "string") {
      value = chunk;
    } else {
      switch (chunk) {
        case -5: {
          value = "\r";
          break;
        }
        case -4: {
          value = "\n";
          break;
        }
        case -3: {
          value = "\r\n";
          break;
        }
        case -2: {
          value = expandTabs ? " " : "	";
          break;
        }
        case -1: {
          if (!expandTabs && atTab) {
            continue;
          }
          value = " ";
          break;
        }
        default: {
          value = String.fromCharCode(chunk);
        }
      }
    }
    atTab = chunk === -2;
    result.push(value);
  }
  return result.join("");
}

// node_modules/micromark/lib/parse.js
function parse(options) {
  const settings = options || {};
  const constructs2 = (
    /** @type {FullNormalizedExtension} */
    combineExtensions([constructs_exports, ...settings.extensions || []])
  );
  const parser = {
    constructs: constructs2,
    content: create(content),
    defined: [],
    document: create(document2),
    flow: create(flow),
    lazy: {},
    string: create(string),
    text: create(text)
  };
  return parser;
  function create(initial) {
    return creator;
    function creator(from) {
      return createTokenizer(parser, initial, from);
    }
  }
}

// node_modules/micromark/lib/postprocess.js
function postprocess(events) {
  while (!subtokenize(events)) {
  }
  return events;
}

// node_modules/micromark/lib/preprocess.js
var search = /[\0\t\n\r]/g;
function preprocess() {
  let column = 1;
  let buffer = "";
  let start = true;
  let atCarriageReturn;
  return preprocessor;
  function preprocessor(value, encoding, end) {
    value = buffer + (typeof value === "string" ? value.toString() : new TextDecoder(encoding || void 0).decode(value));
    const chunks = [];
    let startPosition = 0;
    buffer = "";
    if (start) {
      if (value.charCodeAt(0) === 65279) {
        startPosition++;
      }
      start = void 0;
    }
    while (startPosition < value.length) {
      search.lastIndex = startPosition;
      const match = search.exec(value);
      const endPosition = match && match.index !== void 0 ? match.index : value.length;
      const code2 = value.charCodeAt(endPosition);
      if (!match) {
        buffer = value.slice(startPosition);
        break;
      }
      if (code2 === 10 && startPosition === endPosition && atCarriageReturn) {
        chunks.push(-3);
        atCarriageReturn = void 0;
      } else {
        if (atCarriageReturn) {
          chunks.push(-5);
          atCarriageReturn = void 0;
        }
        if (startPosition < endPosition) {
          chunks.push(value.slice(startPosition, endPosition));
          column += endPosition - startPosition;
        }
        switch (code2) {
          case 0: {
            chunks.push(65533);
            column++;
            break;
          }
          case 9: {
            const next = Math.ceil(column / 4) * 4;
            chunks.push(-2);
            while (column++ < next) {
              chunks.push(-1);
            }
            break;
          }
          case 10: {
            chunks.push(-4);
            column = 1;
            break;
          }
          default: {
            atCarriageReturn = true;
            column = 1;
          }
        }
      }
      startPosition = endPosition + 1;
    }
    if (end) {
      if (atCarriageReturn) {
        chunks.push(-5);
      }
      if (buffer) {
        chunks.push(buffer);
      }
      chunks.push(null);
    }
    return chunks;
  }
}

// node_modules/micromark-util-decode-string/index.js
var characterEscapeOrReference = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function decodeString(value) {
  return value.replace(characterEscapeOrReference, decode);
}
function decode($0, $1, $2) {
  if ($1) {
    return $1;
  }
  const head2 = $2.charCodeAt(0);
  if (head2 === 35) {
    const head3 = $2.charCodeAt(1);
    const hex = head3 === 120 || head3 === 88;
    return decodeNumericCharacterReference($2.slice(hex ? 2 : 1), hex ? 16 : 10);
  }
  return decodeNamedCharacterReference($2) || $0;
}

// node_modules/unist-util-stringify-position/lib/index.js
function stringifyPosition(value) {
  if (!value || typeof value !== "object") {
    return "";
  }
  if ("position" in value || "type" in value) {
    return position(value.position);
  }
  if ("start" in value || "end" in value) {
    return position(value);
  }
  if ("line" in value || "column" in value) {
    return point(value);
  }
  return "";
}
function point(point3) {
  return index(point3 && point3.line) + ":" + index(point3 && point3.column);
}
function position(pos) {
  return point(pos && pos.start) + "-" + point(pos && pos.end);
}
function index(value) {
  return value && typeof value === "number" ? value : 1;
}

// node_modules/mdast-util-from-markdown/lib/index.js
var own = {}.hasOwnProperty;
function fromMarkdown(value, encoding, options) {
  if (typeof encoding !== "string") {
    options = encoding;
    encoding = void 0;
  }
  return compiler(options)(postprocess(parse(options).document().write(preprocess()(value, encoding, true))));
}
function compiler(options) {
  const config = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: opener(link),
      autolinkProtocol: onenterdata,
      autolinkEmail: onenterdata,
      atxHeading: opener(heading),
      blockQuote: opener(blockQuote2),
      characterEscape: onenterdata,
      characterReference: onenterdata,
      codeFenced: opener(codeFlow),
      codeFencedFenceInfo: buffer,
      codeFencedFenceMeta: buffer,
      codeIndented: opener(codeFlow, buffer),
      codeText: opener(codeText2, buffer),
      codeTextData: onenterdata,
      data: onenterdata,
      codeFlowValue: onenterdata,
      definition: opener(definition2),
      definitionDestinationString: buffer,
      definitionLabelString: buffer,
      definitionTitleString: buffer,
      emphasis: opener(emphasis),
      hardBreakEscape: opener(hardBreak),
      hardBreakTrailing: opener(hardBreak),
      htmlFlow: opener(html, buffer),
      htmlFlowData: onenterdata,
      htmlText: opener(html, buffer),
      htmlTextData: onenterdata,
      image: opener(image),
      label: buffer,
      link: opener(link),
      listItem: opener(listItem),
      listItemValue: onenterlistitemvalue,
      listOrdered: opener(list2, onenterlistordered),
      listUnordered: opener(list2),
      paragraph: opener(paragraph),
      reference: onenterreference,
      referenceString: buffer,
      resourceDestinationString: buffer,
      resourceTitleString: buffer,
      setextHeading: opener(heading),
      strong: opener(strong),
      thematicBreak: opener(thematicBreak2)
    },
    exit: {
      atxHeading: closer(),
      atxHeadingSequence: onexitatxheadingsequence,
      autolink: closer(),
      autolinkEmail: onexitautolinkemail,
      autolinkProtocol: onexitautolinkprotocol,
      blockQuote: closer(),
      characterEscapeValue: onexitdata,
      characterReferenceMarkerHexadecimal: onexitcharacterreferencemarker,
      characterReferenceMarkerNumeric: onexitcharacterreferencemarker,
      characterReferenceValue: onexitcharacterreferencevalue,
      characterReference: onexitcharacterreference,
      codeFenced: closer(onexitcodefenced),
      codeFencedFence: onexitcodefencedfence,
      codeFencedFenceInfo: onexitcodefencedfenceinfo,
      codeFencedFenceMeta: onexitcodefencedfencemeta,
      codeFlowValue: onexitdata,
      codeIndented: closer(onexitcodeindented),
      codeText: closer(onexitcodetext),
      codeTextData: onexitdata,
      data: onexitdata,
      definition: closer(),
      definitionDestinationString: onexitdefinitiondestinationstring,
      definitionLabelString: onexitdefinitionlabelstring,
      definitionTitleString: onexitdefinitiontitlestring,
      emphasis: closer(),
      hardBreakEscape: closer(onexithardbreak),
      hardBreakTrailing: closer(onexithardbreak),
      htmlFlow: closer(onexithtmlflow),
      htmlFlowData: onexitdata,
      htmlText: closer(onexithtmltext),
      htmlTextData: onexitdata,
      image: closer(onexitimage),
      label: onexitlabel,
      labelText: onexitlabeltext,
      lineEnding: onexitlineending,
      link: closer(onexitlink),
      listItem: closer(),
      listOrdered: closer(),
      listUnordered: closer(),
      paragraph: closer(),
      referenceString: onexitreferencestring,
      resourceDestinationString: onexitresourcedestinationstring,
      resourceTitleString: onexitresourcetitlestring,
      resource: onexitresource,
      setextHeading: closer(onexitsetextheading),
      setextHeadingLineSequence: onexitsetextheadinglinesequence,
      setextHeadingText: onexitsetextheadingtext,
      strong: closer(),
      thematicBreak: closer()
    }
  };
  configure(config, (options || {}).mdastExtensions || []);
  const data = {};
  return compile;
  function compile(events) {
    let tree = {
      type: "root",
      children: []
    };
    const context = {
      stack: [tree],
      tokenStack: [],
      config,
      enter,
      exit: exit3,
      buffer,
      resume,
      data
    };
    const listStack = [];
    let index2 = -1;
    while (++index2 < events.length) {
      if (events[index2][1].type === "listOrdered" || events[index2][1].type === "listUnordered") {
        if (events[index2][0] === "enter") {
          listStack.push(index2);
        } else {
          const tail = listStack.pop();
          index2 = prepareList(events, tail, index2);
        }
      }
    }
    index2 = -1;
    while (++index2 < events.length) {
      const handler = config[events[index2][0]];
      if (own.call(handler, events[index2][1].type)) {
        handler[events[index2][1].type].call(Object.assign({
          sliceSerialize: events[index2][2].sliceSerialize
        }, context), events[index2][1]);
      }
    }
    if (context.tokenStack.length > 0) {
      const tail = context.tokenStack[context.tokenStack.length - 1];
      const handler = tail[1] || defaultOnError;
      handler.call(context, void 0, tail[0]);
    }
    tree.position = {
      start: point2(events.length > 0 ? events[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: point2(events.length > 0 ? events[events.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    };
    index2 = -1;
    while (++index2 < config.transforms.length) {
      tree = config.transforms[index2](tree) || tree;
    }
    return tree;
  }
  function prepareList(events, start, length) {
    let index2 = start - 1;
    let containerBalance = -1;
    let listSpread = false;
    let listItem2;
    let lineIndex;
    let firstBlankLineIndex;
    let atMarker;
    while (++index2 <= length) {
      const event = events[index2];
      switch (event[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote": {
          if (event[0] === "enter") {
            containerBalance++;
          } else {
            containerBalance--;
          }
          atMarker = void 0;
          break;
        }
        case "lineEndingBlank": {
          if (event[0] === "enter") {
            if (listItem2 && !atMarker && !containerBalance && !firstBlankLineIndex) {
              firstBlankLineIndex = index2;
            }
            atMarker = void 0;
          }
          break;
        }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace": {
          break;
        }
        default: {
          atMarker = void 0;
        }
      }
      if (!containerBalance && event[0] === "enter" && event[1].type === "listItemPrefix" || containerBalance === -1 && event[0] === "exit" && (event[1].type === "listUnordered" || event[1].type === "listOrdered")) {
        if (listItem2) {
          let tailIndex = index2;
          lineIndex = void 0;
          while (tailIndex--) {
            const tailEvent = events[tailIndex];
            if (tailEvent[1].type === "lineEnding" || tailEvent[1].type === "lineEndingBlank") {
              if (tailEvent[0] === "exit") continue;
              if (lineIndex) {
                events[lineIndex][1].type = "lineEndingBlank";
                listSpread = true;
              }
              tailEvent[1].type = "lineEnding";
              lineIndex = tailIndex;
            } else if (tailEvent[1].type === "linePrefix" || tailEvent[1].type === "blockQuotePrefix" || tailEvent[1].type === "blockQuotePrefixWhitespace" || tailEvent[1].type === "blockQuoteMarker" || tailEvent[1].type === "listItemIndent") {
            } else {
              break;
            }
          }
          if (firstBlankLineIndex && (!lineIndex || firstBlankLineIndex < lineIndex)) {
            listItem2._spread = true;
          }
          listItem2.end = Object.assign({}, lineIndex ? events[lineIndex][1].start : event[1].end);
          events.splice(lineIndex || index2, 0, ["exit", listItem2, event[2]]);
          index2++;
          length++;
        }
        if (event[1].type === "listItemPrefix") {
          const item = {
            type: "listItem",
            _spread: false,
            start: Object.assign({}, event[1].start),
            // @ts-expect-error: we’ll add `end` in a second.
            end: void 0
          };
          listItem2 = item;
          events.splice(index2, 0, ["enter", item, event[2]]);
          index2++;
          length++;
          firstBlankLineIndex = void 0;
          atMarker = true;
        }
      }
    }
    events[start][1]._spread = listSpread;
    return length;
  }
  function opener(create, and) {
    return open;
    function open(token) {
      enter.call(this, create(token), token);
      if (and) and.call(this, token);
    }
  }
  function buffer() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function enter(node2, token, errorHandler) {
    const parent = this.stack[this.stack.length - 1];
    const siblings = parent.children;
    siblings.push(node2);
    this.stack.push(node2);
    this.tokenStack.push([token, errorHandler || void 0]);
    node2.position = {
      start: point2(token.start),
      // @ts-expect-error: `end` will be patched later.
      end: void 0
    };
  }
  function closer(and) {
    return close;
    function close(token) {
      if (and) and.call(this, token);
      exit3.call(this, token);
    }
  }
  function exit3(token, onExitError) {
    const node2 = this.stack.pop();
    const open = this.tokenStack.pop();
    if (!open) {
      throw new Error("Cannot close `" + token.type + "` (" + stringifyPosition({
        start: token.start,
        end: token.end
      }) + "): it\u2019s not open");
    } else if (open[0].type !== token.type) {
      if (onExitError) {
        onExitError.call(this, token, open[0]);
      } else {
        const handler = open[1] || defaultOnError;
        handler.call(this, token, open[0]);
      }
    }
    node2.position.end = point2(token.end);
  }
  function resume() {
    return toString(this.stack.pop());
  }
  function onenterlistordered() {
    this.data.expectingFirstListItemValue = true;
  }
  function onenterlistitemvalue(token) {
    if (this.data.expectingFirstListItemValue) {
      const ancestor = this.stack[this.stack.length - 2];
      ancestor.start = Number.parseInt(this.sliceSerialize(token), 10);
      this.data.expectingFirstListItemValue = void 0;
    }
  }
  function onexitcodefencedfenceinfo() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.lang = data2;
  }
  function onexitcodefencedfencemeta() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.meta = data2;
  }
  function onexitcodefencedfence() {
    if (this.data.flowCodeInside) return;
    this.buffer();
    this.data.flowCodeInside = true;
  }
  function onexitcodefenced() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, "");
    this.data.flowCodeInside = void 0;
  }
  function onexitcodeindented() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2.replace(/(\r?\n|\r)$/g, "");
  }
  function onexitdefinitionlabelstring(token) {
    const label2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.label = label2;
    node2.identifier = normalizeIdentifier(this.sliceSerialize(token)).toLowerCase();
  }
  function onexitdefinitiontitlestring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.title = data2;
  }
  function onexitdefinitiondestinationstring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.url = data2;
  }
  function onexitatxheadingsequence(token) {
    const node2 = this.stack[this.stack.length - 1];
    if (!node2.depth) {
      const depth = this.sliceSerialize(token).length;
      node2.depth = depth;
    }
  }
  function onexitsetextheadingtext() {
    this.data.setextHeadingSlurpLineEnding = true;
  }
  function onexitsetextheadinglinesequence(token) {
    const node2 = this.stack[this.stack.length - 1];
    node2.depth = this.sliceSerialize(token).codePointAt(0) === 61 ? 1 : 2;
  }
  function onexitsetextheading() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function onenterdata(token) {
    const node2 = this.stack[this.stack.length - 1];
    const siblings = node2.children;
    let tail = siblings[siblings.length - 1];
    if (!tail || tail.type !== "text") {
      tail = text4();
      tail.position = {
        start: point2(token.start),
        // @ts-expect-error: we’ll add `end` later.
        end: void 0
      };
      siblings.push(tail);
    }
    this.stack.push(tail);
  }
  function onexitdata(token) {
    const tail = this.stack.pop();
    tail.value += this.sliceSerialize(token);
    tail.position.end = point2(token.end);
  }
  function onexitlineending(token) {
    const context = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const tail = context.children[context.children.length - 1];
      tail.position.end = point2(token.end);
      this.data.atHardBreak = void 0;
      return;
    }
    if (!this.data.setextHeadingSlurpLineEnding && config.canContainEols.includes(context.type)) {
      onenterdata.call(this, token);
      onexitdata.call(this, token);
    }
  }
  function onexithardbreak() {
    this.data.atHardBreak = true;
  }
  function onexithtmlflow() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexithtmltext() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexitcodetext() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexitlink() {
    const node2 = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const referenceType = this.data.referenceType || "shortcut";
      node2.type += "Reference";
      node2.referenceType = referenceType;
      delete node2.url;
      delete node2.title;
    } else {
      delete node2.identifier;
      delete node2.label;
    }
    this.data.referenceType = void 0;
  }
  function onexitimage() {
    const node2 = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const referenceType = this.data.referenceType || "shortcut";
      node2.type += "Reference";
      node2.referenceType = referenceType;
      delete node2.url;
      delete node2.title;
    } else {
      delete node2.identifier;
      delete node2.label;
    }
    this.data.referenceType = void 0;
  }
  function onexitlabeltext(token) {
    const string3 = this.sliceSerialize(token);
    const ancestor = this.stack[this.stack.length - 2];
    ancestor.label = decodeString(string3);
    ancestor.identifier = normalizeIdentifier(string3).toLowerCase();
  }
  function onexitlabel() {
    const fragment = this.stack[this.stack.length - 1];
    const value = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    this.data.inReference = true;
    if (node2.type === "link") {
      const children = fragment.children;
      node2.children = children;
    } else {
      node2.alt = value;
    }
  }
  function onexitresourcedestinationstring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.url = data2;
  }
  function onexitresourcetitlestring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.title = data2;
  }
  function onexitresource() {
    this.data.inReference = void 0;
  }
  function onenterreference() {
    this.data.referenceType = "collapsed";
  }
  function onexitreferencestring(token) {
    const label2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.label = label2;
    node2.identifier = normalizeIdentifier(this.sliceSerialize(token)).toLowerCase();
    this.data.referenceType = "full";
  }
  function onexitcharacterreferencemarker(token) {
    this.data.characterReferenceType = token.type;
  }
  function onexitcharacterreferencevalue(token) {
    const data2 = this.sliceSerialize(token);
    const type = this.data.characterReferenceType;
    let value;
    if (type) {
      value = decodeNumericCharacterReference(data2, type === "characterReferenceMarkerNumeric" ? 10 : 16);
      this.data.characterReferenceType = void 0;
    } else {
      const result = decodeNamedCharacterReference(data2);
      value = result;
    }
    const tail = this.stack[this.stack.length - 1];
    tail.value += value;
  }
  function onexitcharacterreference(token) {
    const tail = this.stack.pop();
    tail.position.end = point2(token.end);
  }
  function onexitautolinkprotocol(token) {
    onexitdata.call(this, token);
    const node2 = this.stack[this.stack.length - 1];
    node2.url = this.sliceSerialize(token);
  }
  function onexitautolinkemail(token) {
    onexitdata.call(this, token);
    const node2 = this.stack[this.stack.length - 1];
    node2.url = "mailto:" + this.sliceSerialize(token);
  }
  function blockQuote2() {
    return {
      type: "blockquote",
      children: []
    };
  }
  function codeFlow() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
    };
  }
  function codeText2() {
    return {
      type: "inlineCode",
      value: ""
    };
  }
  function definition2() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: ""
    };
  }
  function emphasis() {
    return {
      type: "emphasis",
      children: []
    };
  }
  function heading() {
    return {
      type: "heading",
      // @ts-expect-error `depth` will be set later.
      depth: 0,
      children: []
    };
  }
  function hardBreak() {
    return {
      type: "break"
    };
  }
  function html() {
    return {
      type: "html",
      value: ""
    };
  }
  function image() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null
    };
  }
  function link() {
    return {
      type: "link",
      title: null,
      url: "",
      children: []
    };
  }
  function list2(token) {
    return {
      type: "list",
      ordered: token.type === "listOrdered",
      start: null,
      spread: token._spread,
      children: []
    };
  }
  function listItem(token) {
    return {
      type: "listItem",
      spread: token._spread,
      checked: null,
      children: []
    };
  }
  function paragraph() {
    return {
      type: "paragraph",
      children: []
    };
  }
  function strong() {
    return {
      type: "strong",
      children: []
    };
  }
  function text4() {
    return {
      type: "text",
      value: ""
    };
  }
  function thematicBreak2() {
    return {
      type: "thematicBreak"
    };
  }
}
function point2(d) {
  return {
    line: d.line,
    column: d.column,
    offset: d.offset
  };
}
function configure(combined, extensions) {
  let index2 = -1;
  while (++index2 < extensions.length) {
    const value = extensions[index2];
    if (Array.isArray(value)) {
      configure(combined, value);
    } else {
      extension(combined, value);
    }
  }
}
function extension(combined, extension2) {
  let key;
  for (key in extension2) {
    if (own.call(extension2, key)) {
      switch (key) {
        case "canContainEols": {
          const right = extension2[key];
          if (right) {
            combined[key].push(...right);
          }
          break;
        }
        case "transforms": {
          const right = extension2[key];
          if (right) {
            combined[key].push(...right);
          }
          break;
        }
        case "enter":
        case "exit": {
          const right = extension2[key];
          if (right) {
            Object.assign(combined[key], right);
          }
          break;
        }
      }
    }
  }
}
function defaultOnError(left, right) {
  if (left) {
    throw new Error("Cannot close `" + left.type + "` (" + stringifyPosition({
      start: left.start,
      end: left.end
    }) + "): a different token (`" + right.type + "`, " + stringifyPosition({
      start: right.start,
      end: right.end
    }) + ") is open");
  } else {
    throw new Error("Cannot close document, a token (`" + right.type + "`, " + stringifyPosition({
      start: right.start,
      end: right.end
    }) + ") is still open");
  }
}

// node_modules/ccount/index.js
function ccount(value, character) {
  const source = String(value);
  if (typeof character !== "string") {
    throw new TypeError("Expected character");
  }
  let count = 0;
  let index2 = source.indexOf(character);
  while (index2 !== -1) {
    count++;
    index2 = source.indexOf(character, index2 + character.length);
  }
  return count;
}

// node_modules/devlop/lib/default.js
function ok() {
}

// node_modules/escape-string-regexp/index.js
function escapeStringRegexp(string3) {
  if (typeof string3 !== "string") {
    throw new TypeError("Expected a string");
  }
  return string3.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}

// node_modules/unist-util-is/lib/index.js
var convert = (
  // Note: overloads in JSDoc can’t yet use different `@template`s.
  /**
   * @type {(
   *   (<Condition extends string>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & {type: Condition}) &
   *   (<Condition extends Props>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Condition) &
   *   (<Condition extends TestFunction>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Predicate<Condition, Node>) &
   *   ((test?: null | undefined) => (node?: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node) &
   *   ((test?: Test) => Check)
   * )}
   */
  /**
   * @param {Test} [test]
   * @returns {Check}
   */
  (function(test) {
    if (test === null || test === void 0) {
      return ok2;
    }
    if (typeof test === "function") {
      return castFactory(test);
    }
    if (typeof test === "object") {
      return Array.isArray(test) ? anyFactory(test) : (
        // Cast because `ReadonlyArray` goes into the above but `isArray`
        // narrows to `Array`.
        propertiesFactory(
          /** @type {Props} */
          test
        )
      );
    }
    if (typeof test === "string") {
      return typeFactory(test);
    }
    throw new Error("Expected function, string, or object as test");
  })
);
function anyFactory(tests) {
  const checks = [];
  let index2 = -1;
  while (++index2 < tests.length) {
    checks[index2] = convert(tests[index2]);
  }
  return castFactory(any);
  function any(...parameters) {
    let index3 = -1;
    while (++index3 < checks.length) {
      if (checks[index3].apply(this, parameters)) return true;
    }
    return false;
  }
}
function propertiesFactory(check) {
  const checkAsRecord = (
    /** @type {Record<string, unknown>} */
    check
  );
  return castFactory(all2);
  function all2(node2) {
    const nodeAsRecord = (
      /** @type {Record<string, unknown>} */
      /** @type {unknown} */
      node2
    );
    let key;
    for (key in check) {
      if (nodeAsRecord[key] !== checkAsRecord[key]) return false;
    }
    return true;
  }
}
function typeFactory(check) {
  return castFactory(type);
  function type(node2) {
    return node2 && node2.type === check;
  }
}
function castFactory(testFunction) {
  return check;
  function check(value, index2, parent) {
    return Boolean(
      looksLikeANode(value) && testFunction.call(
        this,
        value,
        typeof index2 === "number" ? index2 : void 0,
        parent || void 0
      )
    );
  }
}
function ok2() {
  return true;
}
function looksLikeANode(value) {
  return value !== null && typeof value === "object" && "type" in value;
}

// node_modules/unist-util-visit-parents/lib/color.js
function color(d) {
  return d;
}

// node_modules/unist-util-visit-parents/lib/index.js
var empty = [];
var CONTINUE = true;
var EXIT = false;
var SKIP = "skip";
function visitParents(tree, testOrEnterOrVisitors, enterOrVisitorsOrReverse, reverse) {
  if (!tree || typeof tree !== "object") {
    throw new Error("Unexpected value `" + tree + "` for `tree`, expected node");
  }
  let preorder = true;
  let check;
  let visitors;
  let enter;
  let exit3;
  if (typeof enterOrVisitorsOrReverse === "function" || enterOrVisitorsOrReverse && typeof enterOrVisitorsOrReverse === "object") {
    check = /** @type {Test} */
    testOrEnterOrVisitors;
    visitors = enterOrVisitorsOrReverse;
    if (reverse) preorder = false;
  } else {
    visitors = /** @type {Visitors | Visitor} */
    testOrEnterOrVisitors;
    if (enterOrVisitorsOrReverse) preorder = false;
  }
  if (typeof visitors === "function") {
    enter = visitors;
  } else if (visitors && typeof visitors === "object") {
    if (visitors.enter === null || visitors.enter === void 0) {
    } else if (typeof visitors.enter === "function") {
      enter = visitors.enter;
    } else {
      throw new Error(
        "Unexpected value `" + visitors.enter + "` for `visitors.enter`, expected optional visitor"
      );
    }
    if (typeof visitors.exit === "function") {
      exit3 = visitors.exit;
    } else {
      throw new Error(
        "Unexpected value `" + visitors.exit + "` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)"
      );
    }
  } else {
    throw new Error(
      "Unexpected value `" + visitors + "` for `enter` or `visitors`, expected visitor or object with visitors"
    );
  }
  const is2 = convert(check);
  const step = preorder ? 1 : -1;
  factory(tree, void 0, [])();
  function factory(node2, index2, parents) {
    const value = (
      /** @type {Record<string, unknown>} */
      node2 && typeof node2 === "object" ? node2 : {}
    );
    if (typeof value.type === "string") {
      const name = (
        // `hast`
        typeof value.tagName === "string" ? value.tagName : (
          // `xast`
          typeof value.name === "string" ? value.name : void 0
        )
      );
      Object.defineProperty(visit, "name", {
        value: "node (" + color(node2.type + (name ? "<" + name + ">" : "")) + ")"
      });
    }
    return visit;
    function visit() {
      const matches = !check || is2(node2, index2, parents[parents.length - 1] || void 0);
      let result = empty;
      if (enter && matches) {
        result = toResult(enter(node2, parents, index2));
        if (result[0] === EXIT) {
          return result;
        }
      }
      if ("children" in node2 && node2.children) {
        const nodeAsParent = (
          /** @type {UnistParent} */
          node2
        );
        if (nodeAsParent.children && result[0] !== SKIP) {
          let offset = (preorder ? -1 : nodeAsParent.children.length) + step;
          const grandparents = [...parents, nodeAsParent];
          while (offset > -1 && offset < nodeAsParent.children.length) {
            const child = nodeAsParent.children[offset];
            const subresult = factory(child, offset, grandparents)();
            if (subresult[0] === EXIT) {
              return subresult;
            }
            offset = typeof subresult[1] === "number" ? subresult[1] : offset + step;
          }
        }
      }
      if (exit3 && matches) {
        const exitResult = toResult(exit3(node2, parents, index2));
        if (exitResult[0] === SKIP) {
          throw new Error(
            "Unexpected value `" + exitResult[0] + "` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing"
          );
        }
        if (exitResult[0] === EXIT || typeof exitResult[1] === "number") {
          return exitResult;
        }
      }
      return result;
    }
  }
}
function toResult(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (typeof value === "number") {
    return [CONTINUE, value];
  }
  return value === null || value === void 0 ? empty : [value];
}

// node_modules/mdast-util-find-and-replace/lib/index.js
function findAndReplace(tree, list2, options) {
  const settings = options || {};
  const ignored = convert(settings.ignore || []);
  const pairs = toPairs(list2);
  let pairIndex = -1;
  while (++pairIndex < pairs.length) {
    visitParents(tree, visitor);
  }
  function visitor(node2, parents, index2) {
    if (node2.type === "text" && typeof index2 === "number") {
      return handler(node2, parents, index2);
    }
    if (ignored(node2, index2, parents[parents.length - 1])) return SKIP;
  }
  function handler(node2, parents, index2) {
    const parent = parents[parents.length - 1];
    const find = pairs[pairIndex][0];
    const replace2 = pairs[pairIndex][1];
    let start = 0;
    let change = false;
    let nodes = [];
    find.lastIndex = 0;
    let match = find.exec(node2.value);
    while (match) {
      const position2 = match.index;
      const matchObject = {
        index: match.index,
        input: match.input,
        stack: [...parents, node2]
      };
      let value = replace2(...match, matchObject);
      if (typeof value === "string") {
        value = value.length > 0 ? { type: "text", value } : void 0;
      }
      if (value !== false) {
        if (start !== position2) {
          add({ type: "text", value: node2.value.slice(start, position2) });
        }
        if (Array.isArray(value)) {
          for (const child of value) add(child);
        } else if (value) {
          add(value);
        }
        start = position2 + match[0].length;
        change = true;
      }
      if (value === false || match[0].length === 0) {
        const code2 = node2.value.codePointAt(position2) || 0;
        find.lastIndex = position2 + (/[uv]/.test(find.flags) && code2 > 65535 ? 2 : 1);
      }
      if (!find.global) {
        break;
      }
      match = find.exec(node2.value);
    }
    if (change) {
      if (start < node2.value.length) {
        add({ type: "text", value: node2.value.slice(start) });
      }
      parent.children.splice(index2, 1, ...nodes);
    } else {
      nodes = [node2];
    }
    return index2 + nodes.length;
    function add(child) {
      const previous3 = nodes[nodes.length - 1];
      if (previous3 && previous3.type === "text" && child.type === "text") {
        previous3.value += child.value;
      } else {
        nodes.push(child);
      }
    }
  }
}
function toPairs(tupleOrList) {
  if (!Array.isArray(tupleOrList)) {
    throw new TypeError("Expected find and replace tuple or list of tuples");
  }
  const result = [];
  const list2 = !tupleOrList[0] || Array.isArray(tupleOrList[0]) ? (
    /** @type {FindAndReplaceList} */
    tupleOrList
  ) : [
    /** @type {FindAndReplaceTuple} */
    tupleOrList
  ];
  let index2 = -1;
  while (++index2 < list2.length) {
    const tuple = list2[index2];
    result.push([toExpression(tuple[0]), toFunction(tuple[1])]);
  }
  return result;
}
function toExpression(find) {
  return typeof find === "string" ? new RegExp(escapeStringRegexp(find), "g") : find;
}
function toFunction(replace2) {
  return typeof replace2 === "function" ? replace2 : function() {
    return replace2;
  };
}

// node_modules/mdast-util-gfm-autolink-literal/lib/index.js
function gfmAutolinkLiteralFromMarkdown() {
  return {
    transforms: [transformGfmAutolinkLiterals],
    enter: {
      literalAutolink: enterLiteralAutolink,
      literalAutolinkEmail: enterLiteralAutolinkValue,
      literalAutolinkHttp: enterLiteralAutolinkValue,
      literalAutolinkWww: enterLiteralAutolinkValue
    },
    exit: {
      literalAutolink: exitLiteralAutolink,
      literalAutolinkEmail: exitLiteralAutolinkEmail,
      literalAutolinkHttp: exitLiteralAutolinkHttp,
      literalAutolinkWww: exitLiteralAutolinkWww
    }
  };
}
function enterLiteralAutolink(token) {
  this.enter(
    { type: "link", title: null, url: "", children: [], position: void 0 },
    token
  );
}
function enterLiteralAutolinkValue(token) {
  this.config.enter.autolinkProtocol.call(this, token);
}
function exitLiteralAutolinkHttp(token) {
  this.config.exit.autolinkProtocol.call(this, token);
}
function exitLiteralAutolinkWww(token) {
  this.config.exit.data.call(this, token);
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "link");
  node2.url = "http://" + this.sliceSerialize(token);
}
function exitLiteralAutolinkEmail(token) {
  this.config.exit.autolinkEmail.call(this, token);
}
function exitLiteralAutolink(token) {
  this.exit(token);
}
function transformGfmAutolinkLiterals(tree) {
  findAndReplace(
    tree,
    [
      [
        /(?<![\da-z])(https?:\/\/|www(?=\.))([\w-]*\.[\w\-.]*)([^\t\n\r ]*)/gi,
        findUrl
      ],
      [
        /(?<![\w+\-.@])xmpp:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)(\/(?:[\w\-/]|\.(?=[\dA-Za-z]))*)?/g,
        findXmpp
      ],
      [/(?<![\w+\-.@])mailto:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g, findMailto],
      [
        /(?<![\w+\-.]|(?:^|[^\d@A-Za-z])(?:mailto|xmpp):)([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g,
        findEmail
      ]
    ],
    { ignore: ["link", "linkReference"] }
  );
}
function findUrl(_, protocol, domain2, path2, match) {
  if (!previous2(match)) {
    return false;
  }
  let prefix = "";
  if (/^w/i.test(protocol)) {
    domain2 = protocol + domain2;
    protocol = "";
    prefix = "http://";
  }
  if (unicodePunctuation(domain2.charCodeAt(0)) || !isCorrectDomain(domain2)) {
    return false;
  }
  const parts = splitUrl(domain2 + path2);
  const result = {
    type: "link",
    title: null,
    url: prefix + protocol + parts[0],
    children: [{ type: "text", value: protocol + parts[0], position: void 0 }],
    position: void 0
  };
  if (parts[1]) {
    return [result, { type: "text", value: parts[1], position: void 0 }];
  }
  return result;
}
function findEmail(_, atext, label2) {
  if (/[\d\-_]$/.test(label2)) {
    return false;
  }
  return {
    type: "link",
    title: null,
    url: "mailto:" + atext + "@" + label2,
    children: [{ type: "text", value: atext + "@" + label2, position: void 0 }],
    position: void 0
  };
}
function findMailto(_, atext, label2) {
  if (/[\d\-_]$/.test(label2)) {
    return false;
  }
  const value = "mailto:" + atext + "@" + label2;
  return {
    type: "link",
    title: null,
    url: value,
    children: [{ type: "text", value, position: void 0 }],
    position: void 0
  };
}
function findXmpp(matchValue, atext, label2, resource, match) {
  if (/[\d\-_]$/.test(label2) || resource && (!/[A-Za-z]$/.test(resource) || match.input.charAt(match.index + matchValue.length) === "@")) {
    return false;
  }
  const value = "xmpp:" + atext + "@" + label2 + (resource || "");
  return {
    type: "link",
    title: null,
    url: value,
    children: [{ type: "text", value, position: void 0 }],
    position: void 0
  };
}
function isCorrectDomain(domain2) {
  const parts = domain2.split(".");
  if (parts.length < 2 || parts[parts.length - 1] && (/_/.test(parts[parts.length - 1]) || !/[\dA-Za-z]/.test(parts[parts.length - 1])) || parts[parts.length - 2] && (/_/.test(parts[parts.length - 2]) || !/[\dA-Za-z]/.test(parts[parts.length - 2]))) {
    return false;
  }
  return true;
}
function splitUrl(url) {
  let index2 = url.length;
  while (index2 > 0) {
    const code2 = url.charCodeAt(index2 - 1);
    if (code2 === 33 || code2 === 34 || code2 === 38 || code2 === 39 || code2 === 41 || code2 === 44 || code2 === 46 || code2 === 58 || code2 === 59 || code2 === 60 || code2 === 62 || code2 === 63 || code2 === 93 || code2 === 125) {
      index2--;
    } else {
      break;
    }
  }
  if (index2 === url.length) {
    return [url, void 0];
  }
  let trail2 = url.slice(index2);
  url = url.slice(0, index2);
  let closingParenIndex = trail2.indexOf(")");
  const openingParens = ccount(url, "(");
  let closingParens = ccount(url, ")");
  while (closingParenIndex !== -1 && openingParens > closingParens) {
    url += trail2.slice(0, closingParenIndex + 1);
    trail2 = trail2.slice(closingParenIndex + 1);
    closingParenIndex = trail2.indexOf(")");
    closingParens++;
  }
  return [url, trail2];
}
function previous2(match) {
  const code2 = match.input.charCodeAt(match.index - 1);
  return match.index === 0 || unicodeWhitespace(code2) || unicodePunctuation(code2);
}

// node_modules/mdast-util-gfm-footnote/lib/index.js
footnoteReference.peek = footnoteReferencePeek;
function enterFootnoteCallString() {
  this.buffer();
}
function enterFootnoteCall(token) {
  this.enter({ type: "footnoteReference", identifier: "", label: "" }, token);
}
function enterFootnoteDefinitionLabelString() {
  this.buffer();
}
function enterFootnoteDefinition(token) {
  this.enter(
    { type: "footnoteDefinition", identifier: "", label: "", children: [] },
    token
  );
}
function exitFootnoteCallString(token) {
  const label2 = this.resume();
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "footnoteReference");
  node2.identifier = normalizeIdentifier(
    this.sliceSerialize(token)
  ).toLowerCase();
  node2.label = label2;
}
function exitFootnoteCall(token) {
  this.exit(token);
}
function exitFootnoteDefinitionLabelString(token) {
  const label2 = this.resume();
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "footnoteDefinition");
  node2.identifier = normalizeIdentifier(
    this.sliceSerialize(token)
  ).toLowerCase();
  node2.label = label2;
}
function exitFootnoteDefinition(token) {
  this.exit(token);
}
function footnoteReferencePeek() {
  return "[";
}
function footnoteReference(node2, _, state, info) {
  const tracker = state.createTracker(info);
  let value = tracker.move("[^");
  const exit3 = state.enter("footnoteReference");
  const subexit = state.enter("reference");
  value += tracker.move(
    state.safe(state.associationId(node2), { after: "]", before: value })
  );
  subexit();
  exit3();
  value += tracker.move("]");
  return value;
}
function gfmFootnoteFromMarkdown() {
  return {
    enter: {
      gfmFootnoteCallString: enterFootnoteCallString,
      gfmFootnoteCall: enterFootnoteCall,
      gfmFootnoteDefinitionLabelString: enterFootnoteDefinitionLabelString,
      gfmFootnoteDefinition: enterFootnoteDefinition
    },
    exit: {
      gfmFootnoteCallString: exitFootnoteCallString,
      gfmFootnoteCall: exitFootnoteCall,
      gfmFootnoteDefinitionLabelString: exitFootnoteDefinitionLabelString,
      gfmFootnoteDefinition: exitFootnoteDefinition
    }
  };
}

// node_modules/mdast-util-gfm-strikethrough/lib/index.js
handleDelete.attention = attentionDelete;
handleDelete.peek = peekDelete;
function gfmStrikethroughFromMarkdown() {
  return {
    canContainEols: ["delete"],
    enter: { strikethrough: enterStrikethrough },
    exit: { strikethrough: exitStrikethrough }
  };
}
function enterStrikethrough(token) {
  this.enter({ type: "delete", children: [], position: void 0 }, token);
}
function exitStrikethrough(token) {
  this.exit(token);
}
function handleDelete(node2, _, state, info) {
  const tracker = state.createTracker(info);
  const sequence = state.stack.includes("strikethrough") ? "~" : "~~";
  const exit3 = state.enter("strikethrough");
  let value = tracker.move(sequence);
  value += state.containerPhrasing(node2, {
    ...tracker.current(),
    before: value,
    after: "~"
  });
  value += tracker.move(sequence);
  exit3();
  return value;
}
function attentionDelete() {
  return { construct: "strikethrough", markers: ["~"], sizes: [2, 1] };
}
function peekDelete() {
  return "~";
}

// node_modules/mdast-util-gfm-table/lib/index.js
function gfmTableFromMarkdown() {
  return {
    enter: {
      table: enterTable,
      tableData: enterCell,
      tableHeader: enterCell,
      tableRow: enterRow
    },
    exit: {
      codeText: exitCodeText,
      table: exitTable,
      tableData: exit2,
      tableHeader: exit2,
      tableRow: exit2
    }
  };
}
function enterTable(token) {
  const align = token._align;
  ok(align, "expected `_align` on table");
  this.enter(
    {
      type: "table",
      align: align.map(function(d) {
        return d === "none" ? null : d;
      }),
      children: [],
      position: void 0
    },
    token
  );
  this.data.inTable = true;
}
function exitTable(token) {
  this.exit(token);
  this.data.inTable = void 0;
}
function enterRow(token) {
  this.enter({ type: "tableRow", children: [], position: void 0 }, token);
}
function exit2(token) {
  this.exit(token);
}
function enterCell(token) {
  this.enter({ type: "tableCell", children: [], position: void 0 }, token);
}
function exitCodeText(token) {
  let value = this.resume();
  if (this.data.inTable) {
    value = value.replace(/\\([\\|])/g, replace);
  }
  const node2 = this.stack[this.stack.length - 1];
  ok(node2.type === "inlineCode");
  node2.value = value;
  this.exit(token);
}
function replace($0, $1) {
  return $1 === "|" ? $1 : $0;
}

// node_modules/mdast-util-gfm-task-list-item/lib/index.js
function gfmTaskListItemFromMarkdown() {
  return {
    exit: {
      taskListCheckValueChecked: exitCheck,
      taskListCheckValueUnchecked: exitCheck,
      paragraph: exitParagraphWithTaskListItem
    }
  };
}
function exitCheck(token) {
  const node2 = this.stack[this.stack.length - 2];
  ok(node2.type === "listItem");
  node2.checked = token.type === "taskListCheckValueChecked";
}
function exitParagraphWithTaskListItem(token) {
  const parent = this.stack[this.stack.length - 2];
  if (parent && parent.type === "listItem" && typeof parent.checked === "boolean") {
    const node2 = this.stack[this.stack.length - 1];
    ok(node2.type === "paragraph");
    const head2 = node2.children[0];
    if (head2 && head2.type === "text") {
      const siblings = parent.children;
      let index2 = -1;
      let firstParagraph;
      while (++index2 < siblings.length) {
        const sibling = siblings[index2];
        if (sibling.type === "paragraph") {
          firstParagraph = sibling;
          break;
        }
      }
      if (firstParagraph === node2) {
        head2.value = head2.value.slice(1);
        if (head2.value.length === 0) {
          node2.children.shift();
        } else if (node2.position && head2.position && typeof head2.position.start.offset === "number") {
          head2.position.start.column++;
          head2.position.start.offset++;
          node2.position.start = { ...head2.position.start };
        }
      }
    }
  }
  this.exit(token);
}

// node_modules/mdast-util-gfm/lib/index.js
function gfmFromMarkdown() {
  return [
    gfmAutolinkLiteralFromMarkdown(),
    gfmFootnoteFromMarkdown(),
    gfmStrikethroughFromMarkdown(),
    gfmTableFromMarkdown(),
    gfmTaskListItemFromMarkdown()
  ];
}

// node_modules/micromark-extension-gfm-autolink-literal/lib/syntax.js
var wwwPrefix = {
  tokenize: tokenizeWwwPrefix,
  partial: true
};
var domain = {
  tokenize: tokenizeDomain,
  partial: true
};
var path = {
  tokenize: tokenizePath,
  partial: true
};
var trail = {
  tokenize: tokenizeTrail,
  partial: true
};
var emailDomainDotTrail = {
  tokenize: tokenizeEmailDomainDotTrail,
  partial: true
};
var wwwAutolink = {
  name: "wwwAutolink",
  tokenize: tokenizeWwwAutolink,
  previous: previousWww
};
var protocolAutolink = {
  name: "protocolAutolink",
  tokenize: tokenizeProtocolAutolink,
  previous: previousProtocol
};
var emailAutolink = {
  name: "emailAutolink",
  tokenize: tokenizeEmailAutolink,
  previous: previousEmail
};
var text3 = {};
function gfmAutolinkLiteral() {
  return {
    text: text3
  };
}
var code = 48;
while (code < 123) {
  text3[code] = emailAutolink;
  code++;
  if (code === 58) code = 65;
  else if (code === 91) code = 97;
}
text3[43] = emailAutolink;
text3[45] = emailAutolink;
text3[46] = emailAutolink;
text3[95] = emailAutolink;
text3[72] = [emailAutolink, protocolAutolink];
text3[104] = [emailAutolink, protocolAutolink];
text3[87] = [emailAutolink, wwwAutolink];
text3[119] = [emailAutolink, wwwAutolink];
function tokenizeEmailAutolink(effects, ok3, nok) {
  const self = this;
  let dot;
  let data;
  return start;
  function start(code2) {
    if (!gfmAtext(code2) || !previousEmail.call(self, self.previous) || previousUnbalanced(self.events)) {
      return nok(code2);
    }
    effects.enter("literalAutolink");
    effects.enter("literalAutolinkEmail");
    return atext(code2);
  }
  function atext(code2) {
    if (gfmAtext(code2)) {
      effects.consume(code2);
      return atext;
    }
    if (code2 === 64) {
      effects.consume(code2);
      return emailDomain;
    }
    return nok(code2);
  }
  function emailDomain(code2) {
    if (code2 === 46) {
      return effects.check(emailDomainDotTrail, emailDomainAfter, emailDomainDot)(code2);
    }
    if (code2 === 45 || code2 === 95 || asciiAlphanumeric(code2)) {
      data = true;
      effects.consume(code2);
      return emailDomain;
    }
    return emailDomainAfter(code2);
  }
  function emailDomainDot(code2) {
    effects.consume(code2);
    dot = true;
    return emailDomain;
  }
  function emailDomainAfter(code2) {
    if (data && dot && asciiAlpha(self.previous)) {
      effects.exit("literalAutolinkEmail");
      effects.exit("literalAutolink");
      return ok3(code2);
    }
    return nok(code2);
  }
}
function tokenizeWwwAutolink(effects, ok3, nok) {
  const self = this;
  return wwwStart;
  function wwwStart(code2) {
    if (code2 !== 87 && code2 !== 119 || !previousWww.call(self, self.previous) || previousUnbalanced(self.events)) {
      return nok(code2);
    }
    effects.enter("literalAutolink");
    effects.enter("literalAutolinkWww");
    return effects.check(wwwPrefix, effects.attempt(domain, effects.attempt(path, wwwAfter), nok), nok)(code2);
  }
  function wwwAfter(code2) {
    effects.exit("literalAutolinkWww");
    effects.exit("literalAutolink");
    return ok3(code2);
  }
}
function tokenizeProtocolAutolink(effects, ok3, nok) {
  const self = this;
  let buffer = "";
  let seen = false;
  return protocolStart;
  function protocolStart(code2) {
    if ((code2 === 72 || code2 === 104) && previousProtocol.call(self, self.previous) && !previousUnbalanced(self.events)) {
      effects.enter("literalAutolink");
      effects.enter("literalAutolinkHttp");
      buffer += String.fromCodePoint(code2);
      effects.consume(code2);
      return protocolPrefixInside;
    }
    return nok(code2);
  }
  function protocolPrefixInside(code2) {
    if (asciiAlpha(code2) && buffer.length < 5) {
      buffer += String.fromCodePoint(code2);
      effects.consume(code2);
      return protocolPrefixInside;
    }
    if (code2 === 58) {
      const protocol = buffer.toLowerCase();
      if (protocol === "http" || protocol === "https") {
        effects.consume(code2);
        return protocolSlashesInside;
      }
    }
    return nok(code2);
  }
  function protocolSlashesInside(code2) {
    if (code2 === 47) {
      effects.consume(code2);
      if (seen) {
        return afterProtocol;
      }
      seen = true;
      return protocolSlashesInside;
    }
    return nok(code2);
  }
  function afterProtocol(code2) {
    return code2 === null || asciiControl(code2) || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2) || unicodePunctuation(code2) ? nok(code2) : effects.attempt(domain, effects.attempt(path, protocolAfter), nok)(code2);
  }
  function protocolAfter(code2) {
    effects.exit("literalAutolinkHttp");
    effects.exit("literalAutolink");
    return ok3(code2);
  }
}
function tokenizeWwwPrefix(effects, ok3, nok) {
  let size2 = 0;
  return wwwPrefixInside;
  function wwwPrefixInside(code2) {
    if ((code2 === 87 || code2 === 119) && size2 < 3) {
      size2++;
      effects.consume(code2);
      return wwwPrefixInside;
    }
    if (code2 === 46 && size2 === 3) {
      effects.consume(code2);
      return wwwPrefixAfter;
    }
    return nok(code2);
  }
  function wwwPrefixAfter(code2) {
    return code2 === null ? nok(code2) : ok3(code2);
  }
}
function tokenizeDomain(effects, ok3, nok) {
  let underscoreInLastSegment;
  let underscoreInLastLastSegment;
  let seen;
  return domainInside;
  function domainInside(code2) {
    if (code2 === 46 || code2 === 95) {
      return effects.check(trail, domainAfter, domainAtPunctuation)(code2);
    }
    if (code2 === null || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2) || code2 !== 45 && unicodePunctuation(code2)) {
      return domainAfter(code2);
    }
    seen = true;
    effects.consume(code2);
    return domainInside;
  }
  function domainAtPunctuation(code2) {
    if (code2 === 95) {
      underscoreInLastSegment = true;
    } else {
      underscoreInLastLastSegment = underscoreInLastSegment;
      underscoreInLastSegment = void 0;
    }
    effects.consume(code2);
    return domainInside;
  }
  function domainAfter(code2) {
    if (underscoreInLastLastSegment || underscoreInLastSegment || !seen) {
      return nok(code2);
    }
    return ok3(code2);
  }
}
function tokenizePath(effects, ok3) {
  let sizeOpen = 0;
  let sizeClose = 0;
  return pathInside;
  function pathInside(code2) {
    if (code2 === 40) {
      sizeOpen++;
      effects.consume(code2);
      return pathInside;
    }
    if (code2 === 41 && sizeClose < sizeOpen) {
      return pathAtPunctuation(code2);
    }
    if (code2 === 33 || code2 === 34 || code2 === 38 || code2 === 39 || code2 === 41 || code2 === 42 || code2 === 44 || code2 === 46 || code2 === 58 || code2 === 59 || code2 === 60 || code2 === 63 || code2 === 93 || code2 === 95 || code2 === 126) {
      return effects.check(trail, ok3, pathAtPunctuation)(code2);
    }
    if (code2 === null || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2)) {
      return ok3(code2);
    }
    effects.consume(code2);
    return pathInside;
  }
  function pathAtPunctuation(code2) {
    if (code2 === 41) {
      sizeClose++;
    }
    effects.consume(code2);
    return pathInside;
  }
}
function tokenizeTrail(effects, ok3, nok) {
  return trail2;
  function trail2(code2) {
    if (code2 === 33 || code2 === 34 || code2 === 39 || code2 === 41 || code2 === 42 || code2 === 44 || code2 === 46 || code2 === 58 || code2 === 59 || code2 === 63 || code2 === 95 || code2 === 126) {
      effects.consume(code2);
      return trail2;
    }
    if (code2 === 38) {
      effects.consume(code2);
      return trailCharacterReferenceStart;
    }
    if (code2 === 93) {
      effects.consume(code2);
      return trailBracketAfter;
    }
    if (
      // `<` is an end.
      code2 === 60 || // So is whitespace.
      code2 === null || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2)
    ) {
      return ok3(code2);
    }
    return nok(code2);
  }
  function trailBracketAfter(code2) {
    if (code2 === null || code2 === 40 || code2 === 91 || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2)) {
      return ok3(code2);
    }
    return trail2(code2);
  }
  function trailCharacterReferenceStart(code2) {
    return asciiAlpha(code2) ? trailCharacterReferenceInside(code2) : nok(code2);
  }
  function trailCharacterReferenceInside(code2) {
    if (code2 === 59) {
      effects.consume(code2);
      return trail2;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return trailCharacterReferenceInside;
    }
    return nok(code2);
  }
}
function tokenizeEmailDomainDotTrail(effects, ok3, nok) {
  return start;
  function start(code2) {
    effects.consume(code2);
    return after;
  }
  function after(code2) {
    return asciiAlphanumeric(code2) ? nok(code2) : ok3(code2);
  }
}
function previousWww(code2) {
  return code2 === null || code2 === 40 || code2 === 42 || code2 === 95 || code2 === 91 || code2 === 93 || code2 === 126 || markdownLineEndingOrSpace(code2);
}
function previousProtocol(code2) {
  return !asciiAlpha(code2);
}
function previousEmail(code2) {
  return !(code2 === 47 || gfmAtext(code2));
}
function gfmAtext(code2) {
  return code2 === 43 || code2 === 45 || code2 === 46 || code2 === 95 || asciiAlphanumeric(code2);
}
function previousUnbalanced(events) {
  let index2 = events.length;
  let result = false;
  while (index2--) {
    const token = events[index2][1];
    if ((token.type === "labelLink" || token.type === "labelImage") && !token._balanced) {
      result = true;
      break;
    }
    if (token._gfmAutolinkLiteralWalkedInto) {
      result = false;
      break;
    }
  }
  if (events.length > 0 && !result) {
    events[events.length - 1][1]._gfmAutolinkLiteralWalkedInto = true;
  }
  return result;
}

// node_modules/micromark-extension-gfm-footnote/lib/syntax.js
var indent = {
  tokenize: tokenizeIndent2,
  partial: true
};
function gfmFootnote() {
  return {
    document: {
      [91]: {
        name: "gfmFootnoteDefinition",
        tokenize: tokenizeDefinitionStart,
        continuation: {
          tokenize: tokenizeDefinitionContinuation
        },
        exit: gfmFootnoteDefinitionEnd
      }
    },
    text: {
      [91]: {
        name: "gfmFootnoteCall",
        tokenize: tokenizeGfmFootnoteCall
      },
      [93]: {
        name: "gfmPotentialFootnoteCall",
        add: "after",
        tokenize: tokenizePotentialGfmFootnoteCall,
        resolveTo: resolveToPotentialGfmFootnoteCall
      }
    }
  };
}
function tokenizePotentialGfmFootnoteCall(effects, ok3, nok) {
  const self = this;
  let index2 = self.events.length;
  const defined = self.parser.gfmFootnotes || (self.parser.gfmFootnotes = []);
  let labelStart;
  while (index2--) {
    const token = self.events[index2][1];
    if (token.type === "labelImage") {
      labelStart = token;
      break;
    }
    if (token.type === "gfmFootnoteCall" || token.type === "labelLink" || token.type === "label" || token.type === "image" || token.type === "link") {
      break;
    }
  }
  return start;
  function start(code2) {
    if (!labelStart || !labelStart._balanced) {
      return nok(code2);
    }
    const id = normalizeIdentifier(self.sliceSerialize({
      start: labelStart.end,
      end: self.now()
    }));
    if (id.codePointAt(0) !== 94 || !defined.includes(id.slice(1))) {
      return nok(code2);
    }
    effects.enter("gfmFootnoteCallLabelMarker");
    effects.consume(code2);
    effects.exit("gfmFootnoteCallLabelMarker");
    return ok3(code2);
  }
}
function resolveToPotentialGfmFootnoteCall(events, context) {
  let index2 = events.length;
  let labelStart;
  while (index2--) {
    if (events[index2][1].type === "labelImage" && events[index2][0] === "enter") {
      labelStart = events[index2][1];
      break;
    }
  }
  events[index2 + 1][1].type = "data";
  events[index2 + 3][1].type = "gfmFootnoteCallLabelMarker";
  const call = {
    type: "gfmFootnoteCall",
    start: Object.assign({}, events[index2 + 3][1].start),
    end: Object.assign({}, events[events.length - 1][1].end)
  };
  const marker = {
    type: "gfmFootnoteCallMarker",
    start: Object.assign({}, events[index2 + 3][1].end),
    end: Object.assign({}, events[index2 + 3][1].end)
  };
  marker.end.column++;
  marker.end.offset++;
  marker.end._bufferIndex++;
  const string3 = {
    type: "gfmFootnoteCallString",
    start: Object.assign({}, marker.end),
    end: Object.assign({}, events[events.length - 1][1].start)
  };
  const chunk = {
    type: "chunkString",
    contentType: "string",
    start: Object.assign({}, string3.start),
    end: Object.assign({}, string3.end)
  };
  const replacement2 = [
    // Take the `labelImageMarker` (now `data`, the `!`)
    events[index2 + 1],
    events[index2 + 2],
    ["enter", call, context],
    // The `[`
    events[index2 + 3],
    events[index2 + 4],
    // The `^`.
    ["enter", marker, context],
    ["exit", marker, context],
    // Everything in between.
    ["enter", string3, context],
    ["enter", chunk, context],
    ["exit", chunk, context],
    ["exit", string3, context],
    // The ending (`]`, properly parsed and labelled).
    events[events.length - 2],
    events[events.length - 1],
    ["exit", call, context]
  ];
  events.splice(index2, events.length - index2 + 1, ...replacement2);
  return events;
}
function tokenizeGfmFootnoteCall(effects, ok3, nok) {
  const self = this;
  const defined = self.parser.gfmFootnotes || (self.parser.gfmFootnotes = []);
  let size2 = 0;
  let data;
  return start;
  function start(code2) {
    effects.enter("gfmFootnoteCall");
    effects.enter("gfmFootnoteCallLabelMarker");
    effects.consume(code2);
    effects.exit("gfmFootnoteCallLabelMarker");
    return callStart;
  }
  function callStart(code2) {
    if (code2 !== 94) return nok(code2);
    effects.enter("gfmFootnoteCallMarker");
    effects.consume(code2);
    effects.exit("gfmFootnoteCallMarker");
    effects.enter("gfmFootnoteCallString");
    effects.enter("chunkString").contentType = "string";
    return callData;
  }
  function callData(code2) {
    if (
      // Too long.
      size2 > 999 || // Closing brace with nothing.
      code2 === 93 && !data || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      code2 === null || code2 === 91 || markdownLineEndingOrSpace(code2)
    ) {
      return nok(code2);
    }
    if (code2 === 93) {
      effects.exit("chunkString");
      const token = effects.exit("gfmFootnoteCallString");
      if (!defined.includes(normalizeIdentifier(self.sliceSerialize(token)))) {
        return nok(code2);
      }
      effects.enter("gfmFootnoteCallLabelMarker");
      effects.consume(code2);
      effects.exit("gfmFootnoteCallLabelMarker");
      effects.exit("gfmFootnoteCall");
      return ok3;
    }
    if (!markdownLineEndingOrSpace(code2)) {
      data = true;
    }
    size2++;
    effects.consume(code2);
    return code2 === 92 ? callEscape : callData;
  }
  function callEscape(code2) {
    if (code2 === 91 || code2 === 92 || code2 === 93) {
      effects.consume(code2);
      size2++;
      return callData;
    }
    return callData(code2);
  }
}
function tokenizeDefinitionStart(effects, ok3, nok) {
  const self = this;
  const defined = self.parser.gfmFootnotes || (self.parser.gfmFootnotes = []);
  let identifier;
  let size2 = 0;
  let data;
  return start;
  function start(code2) {
    effects.enter("gfmFootnoteDefinition")._container = true;
    effects.enter("gfmFootnoteDefinitionLabel");
    effects.enter("gfmFootnoteDefinitionLabelMarker");
    effects.consume(code2);
    effects.exit("gfmFootnoteDefinitionLabelMarker");
    return labelAtMarker;
  }
  function labelAtMarker(code2) {
    if (code2 === 94) {
      effects.enter("gfmFootnoteDefinitionMarker");
      effects.consume(code2);
      effects.exit("gfmFootnoteDefinitionMarker");
      effects.enter("gfmFootnoteDefinitionLabelString");
      effects.enter("chunkString").contentType = "string";
      return labelInside;
    }
    return nok(code2);
  }
  function labelInside(code2) {
    if (
      // Too long.
      size2 > 999 || // Closing brace with nothing.
      code2 === 93 && !data || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      code2 === null || code2 === 91 || markdownLineEndingOrSpace(code2)
    ) {
      return nok(code2);
    }
    if (code2 === 93) {
      effects.exit("chunkString");
      const token = effects.exit("gfmFootnoteDefinitionLabelString");
      identifier = normalizeIdentifier(self.sliceSerialize(token));
      effects.enter("gfmFootnoteDefinitionLabelMarker");
      effects.consume(code2);
      effects.exit("gfmFootnoteDefinitionLabelMarker");
      effects.exit("gfmFootnoteDefinitionLabel");
      return labelAfter;
    }
    if (!markdownLineEndingOrSpace(code2)) {
      data = true;
    }
    size2++;
    effects.consume(code2);
    return code2 === 92 ? labelEscape : labelInside;
  }
  function labelEscape(code2) {
    if (code2 === 91 || code2 === 92 || code2 === 93) {
      effects.consume(code2);
      size2++;
      return labelInside;
    }
    return labelInside(code2);
  }
  function labelAfter(code2) {
    if (code2 === 58) {
      effects.enter("definitionMarker");
      effects.consume(code2);
      effects.exit("definitionMarker");
      if (!defined.includes(identifier)) {
        defined.push(identifier);
      }
      return factorySpace(effects, whitespaceAfter, "gfmFootnoteDefinitionWhitespace");
    }
    return nok(code2);
  }
  function whitespaceAfter(code2) {
    return ok3(code2);
  }
}
function tokenizeDefinitionContinuation(effects, ok3, nok) {
  return effects.check(blankLine, ok3, effects.attempt(indent, ok3, nok));
}
function gfmFootnoteDefinitionEnd(effects) {
  effects.exit("gfmFootnoteDefinition");
}
function tokenizeIndent2(effects, ok3, nok) {
  const self = this;
  return factorySpace(effects, afterPrefix, "gfmFootnoteDefinitionIndent", 4 + 1);
  function afterPrefix(code2) {
    const tail = self.events[self.events.length - 1];
    return tail && tail[1].type === "gfmFootnoteDefinitionIndent" && tail[2].sliceSerialize(tail[1], true).length === 4 ? ok3(code2) : nok(code2);
  }
}

// node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function gfmStrikethrough(options) {
  const options_ = options || {};
  let single = options_.singleTilde;
  const tokenizer = {
    name: "strikethrough",
    tokenize: tokenizeStrikethrough,
    resolveAll: resolveAllStrikethrough
  };
  if (single === null || single === void 0) {
    single = true;
  }
  return {
    text: {
      [126]: tokenizer
    },
    insideSpan: {
      null: [tokenizer]
    },
    attentionMarkers: {
      null: [126]
    }
  };
  function resolveAllStrikethrough(events, context) {
    let index2 = -1;
    while (++index2 < events.length) {
      if (events[index2][0] === "enter" && events[index2][1].type === "strikethroughSequenceTemporary" && events[index2][1]._close) {
        let open = index2;
        while (open--) {
          if (events[open][0] === "exit" && events[open][1].type === "strikethroughSequenceTemporary" && events[open][1]._open && // If the sizes are the same:
          events[index2][1].end.offset - events[index2][1].start.offset === events[open][1].end.offset - events[open][1].start.offset) {
            events[index2][1].type = "strikethroughSequence";
            events[open][1].type = "strikethroughSequence";
            const strikethrough = {
              type: "strikethrough",
              start: Object.assign({}, events[open][1].start),
              end: Object.assign({}, events[index2][1].end)
            };
            const text4 = {
              type: "strikethroughText",
              start: Object.assign({}, events[open][1].end),
              end: Object.assign({}, events[index2][1].start)
            };
            const nextEvents = [["enter", strikethrough, context], ["enter", events[open][1], context], ["exit", events[open][1], context], ["enter", text4, context]];
            const insideSpan2 = context.parser.constructs.insideSpan.null;
            if (insideSpan2) {
              splice(nextEvents, nextEvents.length, 0, resolveAll(insideSpan2, events.slice(open + 1, index2), context));
            }
            splice(nextEvents, nextEvents.length, 0, [["exit", text4, context], ["enter", events[index2][1], context], ["exit", events[index2][1], context], ["exit", strikethrough, context]]);
            splice(events, open - 1, index2 - open + 3, nextEvents);
            index2 = open + nextEvents.length - 2;
            break;
          }
        }
      }
    }
    index2 = -1;
    while (++index2 < events.length) {
      if (events[index2][1].type === "strikethroughSequenceTemporary") {
        events[index2][1].type = "data";
      }
    }
    return events;
  }
  function tokenizeStrikethrough(effects, ok3, nok) {
    const previous3 = this.previous;
    const events = this.events;
    let size2 = 0;
    return start;
    function start(code2) {
      if (previous3 === 126 && events[events.length - 1][1].type !== "characterEscape") {
        return nok(code2);
      }
      effects.enter("strikethroughSequenceTemporary");
      return more(code2);
    }
    function more(code2) {
      const before = classifyCharacter(previous3);
      if (code2 === 126) {
        if (size2 > 1) return nok(code2);
        effects.consume(code2);
        size2++;
        return more;
      }
      if (size2 < 2 && !single) return nok(code2);
      const token = effects.exit("strikethroughSequenceTemporary");
      const after = classifyCharacter(code2);
      token._open = !after || after === 2 && Boolean(before);
      token._close = !before || before === 2 && Boolean(after);
      return ok3(code2);
    }
  }
}

// node_modules/micromark-extension-gfm-table/lib/edit-map.js
var EditMap2 = class {
  /**
   * Create a new edit map.
   */
  constructor() {
    this.map = [];
    this.index = /* @__PURE__ */ new Map();
  }
  /**
   * Create an edit: a remove and/or add at a certain place.
   *
   * @param {number} index
   *   Index at which to apply the edit.
   * @param {number} remove
   *   Count of items to remove at the index.
   * @param {Array<Event>} add
   *   Items to add at the index.
   * @returns {undefined}
   *   Nothing.
   */
  add(index2, remove, add) {
    addImplementation2(this, index2, remove, add);
  }
  // To do: add this when moving to `micromark`.
  // /**
  //  * Create an edit: but insert `add` before existing additions.
  //  *
  //  * @param {number} index
  //  * @param {number} remove
  //  * @param {Array<Event>} add
  //  * @returns {undefined}
  //  */
  // addBefore(index, remove, add) {
  //   addImplementation(this, index, remove, add, true)
  // }
  /**
   * Done, change the events.
   *
   * @param {Array<Event>} events
   *   List of events to apply the edits to.
   * @returns {undefined}
   *   Nothing.
   */
  consume(events) {
    this.map.sort(function(a, b) {
      return a[0] - b[0];
    });
    if (this.map.length === 0) {
      return;
    }
    let index2 = this.map.length;
    const vecs = [];
    while (index2 > 0) {
      index2 -= 1;
      vecs.push(events.slice(this.map[index2][0] + this.map[index2][1]), this.map[index2][2]);
      events.length = this.map[index2][0];
    }
    vecs.push(events.slice());
    events.length = 0;
    let slice = vecs.pop();
    while (slice) {
      for (const element2 of slice) {
        events.push(element2);
      }
      slice = vecs.pop();
    }
    this.map.length = 0;
    this.index.clear();
  }
};
function addImplementation2(editMap, at, remove, add) {
  if (remove === 0 && add.length === 0) {
    return;
  }
  const existing = editMap.index.get(at);
  if (existing) {
    existing[1] += remove;
    existing[2].push(...add);
    return;
  }
  const change = [at, remove, add];
  editMap.map.push(change);
  editMap.index.set(at, change);
}

// node_modules/micromark-extension-gfm-table/lib/infer.js
function gfmTableAlign(events, index2) {
  let inDelimiterRow = false;
  const align = [];
  while (index2 < events.length) {
    const event = events[index2];
    if (inDelimiterRow) {
      if (event[0] === "enter") {
        if (event[1].type === "tableContent") {
          align.push(events[index2 + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
        }
      } else if (event[1].type === "tableContent") {
        if (events[index2 - 1][1].type === "tableDelimiterMarker") {
          const alignIndex = align.length - 1;
          align[alignIndex] = align[alignIndex] === "left" ? "center" : "right";
        }
      } else if (event[1].type === "tableDelimiterRow") {
        break;
      }
    } else if (event[0] === "enter" && event[1].type === "tableDelimiterRow") {
      inDelimiterRow = true;
    }
    index2 += 1;
  }
  return align;
}

// node_modules/micromark-extension-gfm-table/lib/syntax.js
function gfmTable() {
  return {
    flow: {
      null: {
        name: "table",
        tokenize: tokenizeTable,
        resolveAll: resolveTable
      }
    }
  };
}
function tokenizeTable(effects, ok3, nok) {
  const self = this;
  let size2 = 0;
  let sizeB = 0;
  let seen;
  return start;
  function start(code2) {
    let index2 = self.events.length - 1;
    while (index2 > -1) {
      const {
        type
      } = self.events[index2][1];
      if (type === "lineEnding" || // Note: markdown-rs uses `whitespace` instead of `linePrefix`
      type === "linePrefix") {
        index2--;
      } else {
        break;
      }
    }
    const tail = index2 > -1 ? self.events[index2][1].type : null;
    const next = tail === "tableHead" || tail === "tableRow" ? bodyRowStart : headRowBefore;
    if (next === bodyRowStart && self.parser.lazy[self.now().line]) {
      return nok(code2);
    }
    return next(code2);
  }
  function headRowBefore(code2) {
    effects.enter("tableHead");
    effects.enter("tableRow");
    return headRowStart(code2);
  }
  function headRowStart(code2) {
    if (code2 === 124) {
      return headRowBreak(code2);
    }
    seen = true;
    sizeB += 1;
    return headRowBreak(code2);
  }
  function headRowBreak(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (markdownLineEnding(code2)) {
      if (sizeB > 1) {
        sizeB = 0;
        self.interrupt = true;
        effects.exit("tableRow");
        effects.enter("lineEnding");
        effects.consume(code2);
        effects.exit("lineEnding");
        return headDelimiterStart;
      }
      return nok(code2);
    }
    if (markdownSpace(code2)) {
      return factorySpace(effects, headRowBreak, "whitespace")(code2);
    }
    sizeB += 1;
    if (seen) {
      seen = false;
      size2 += 1;
    }
    if (code2 === 124) {
      effects.enter("tableCellDivider");
      effects.consume(code2);
      effects.exit("tableCellDivider");
      seen = true;
      return headRowBreak;
    }
    effects.enter("data");
    return headRowData(code2);
  }
  function headRowData(code2) {
    if (code2 === null || code2 === 124 || markdownLineEndingOrSpace(code2)) {
      effects.exit("data");
      return headRowBreak(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? headRowEscape : headRowData;
  }
  function headRowEscape(code2) {
    if (code2 === 92 || code2 === 124) {
      effects.consume(code2);
      return headRowData;
    }
    return headRowData(code2);
  }
  function headDelimiterStart(code2) {
    self.interrupt = false;
    if (self.parser.lazy[self.now().line]) {
      return nok(code2);
    }
    effects.enter("tableDelimiterRow");
    seen = false;
    if (markdownSpace(code2)) {
      return factorySpace(effects, headDelimiterBefore, "linePrefix", self.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2);
    }
    return headDelimiterBefore(code2);
  }
  function headDelimiterBefore(code2) {
    if (code2 === 45 || code2 === 58) {
      return headDelimiterValueBefore(code2);
    }
    if (code2 === 124) {
      seen = true;
      effects.enter("tableCellDivider");
      effects.consume(code2);
      effects.exit("tableCellDivider");
      return headDelimiterCellBefore;
    }
    return headDelimiterNok(code2);
  }
  function headDelimiterCellBefore(code2) {
    if (markdownSpace(code2)) {
      return factorySpace(effects, headDelimiterValueBefore, "whitespace")(code2);
    }
    return headDelimiterValueBefore(code2);
  }
  function headDelimiterValueBefore(code2) {
    if (code2 === 58) {
      sizeB += 1;
      seen = true;
      effects.enter("tableDelimiterMarker");
      effects.consume(code2);
      effects.exit("tableDelimiterMarker");
      return headDelimiterLeftAlignmentAfter;
    }
    if (code2 === 45) {
      sizeB += 1;
      return headDelimiterLeftAlignmentAfter(code2);
    }
    if (code2 === null || markdownLineEnding(code2)) {
      return headDelimiterCellAfter(code2);
    }
    return headDelimiterNok(code2);
  }
  function headDelimiterLeftAlignmentAfter(code2) {
    if (code2 === 45) {
      effects.enter("tableDelimiterFiller");
      return headDelimiterFiller(code2);
    }
    return headDelimiterNok(code2);
  }
  function headDelimiterFiller(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return headDelimiterFiller;
    }
    if (code2 === 58) {
      seen = true;
      effects.exit("tableDelimiterFiller");
      effects.enter("tableDelimiterMarker");
      effects.consume(code2);
      effects.exit("tableDelimiterMarker");
      return headDelimiterRightAlignmentAfter;
    }
    effects.exit("tableDelimiterFiller");
    return headDelimiterRightAlignmentAfter(code2);
  }
  function headDelimiterRightAlignmentAfter(code2) {
    if (markdownSpace(code2)) {
      return factorySpace(effects, headDelimiterCellAfter, "whitespace")(code2);
    }
    return headDelimiterCellAfter(code2);
  }
  function headDelimiterCellAfter(code2) {
    if (code2 === 124) {
      return headDelimiterBefore(code2);
    }
    if (code2 === null || markdownLineEnding(code2)) {
      if (!seen || size2 !== sizeB) {
        return headDelimiterNok(code2);
      }
      effects.exit("tableDelimiterRow");
      effects.exit("tableHead");
      return ok3(code2);
    }
    return headDelimiterNok(code2);
  }
  function headDelimiterNok(code2) {
    return nok(code2);
  }
  function bodyRowStart(code2) {
    effects.enter("tableRow");
    return bodyRowBreak(code2);
  }
  function bodyRowBreak(code2) {
    if (code2 === 124) {
      effects.enter("tableCellDivider");
      effects.consume(code2);
      effects.exit("tableCellDivider");
      return bodyRowBreak;
    }
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("tableRow");
      return ok3(code2);
    }
    if (markdownSpace(code2)) {
      return factorySpace(effects, bodyRowBreak, "whitespace")(code2);
    }
    effects.enter("data");
    return bodyRowData(code2);
  }
  function bodyRowData(code2) {
    if (code2 === null || code2 === 124 || markdownLineEndingOrSpace(code2)) {
      effects.exit("data");
      return bodyRowBreak(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? bodyRowEscape : bodyRowData;
  }
  function bodyRowEscape(code2) {
    if (code2 === 92 || code2 === 124) {
      effects.consume(code2);
      return bodyRowData;
    }
    return bodyRowData(code2);
  }
}
function resolveTable(events, context) {
  let index2 = -1;
  let inFirstCellAwaitingPipe = true;
  let rowKind = 0;
  let lastCell = [0, 0, 0, 0];
  let cell = [0, 0, 0, 0];
  let afterHeadAwaitingFirstBodyRow = false;
  let lastTableEnd = 0;
  let currentTable;
  let currentBody;
  let currentCell;
  const map = new EditMap2();
  while (++index2 < events.length) {
    const event = events[index2];
    const token = event[1];
    if (event[0] === "enter") {
      if (token.type === "tableHead") {
        afterHeadAwaitingFirstBodyRow = false;
        if (lastTableEnd !== 0) {
          flushTableEnd(map, context, lastTableEnd, currentTable, currentBody);
          currentBody = void 0;
          lastTableEnd = 0;
        }
        currentTable = {
          type: "table",
          start: Object.assign({}, token.start),
          // Note: correct end is set later.
          end: Object.assign({}, token.end)
        };
        map.add(index2, 0, [["enter", currentTable, context]]);
      } else if (token.type === "tableRow" || token.type === "tableDelimiterRow") {
        inFirstCellAwaitingPipe = true;
        currentCell = void 0;
        lastCell = [0, 0, 0, 0];
        cell = [0, index2 + 1, 0, 0];
        if (afterHeadAwaitingFirstBodyRow) {
          afterHeadAwaitingFirstBodyRow = false;
          currentBody = {
            type: "tableBody",
            start: Object.assign({}, token.start),
            // Note: correct end is set later.
            end: Object.assign({}, token.end)
          };
          map.add(index2, 0, [["enter", currentBody, context]]);
        }
        rowKind = token.type === "tableDelimiterRow" ? 2 : currentBody ? 3 : 1;
      } else if (rowKind && (token.type === "data" || token.type === "tableDelimiterMarker" || token.type === "tableDelimiterFiller")) {
        inFirstCellAwaitingPipe = false;
        if (cell[2] === 0) {
          if (lastCell[1] !== 0) {
            cell[0] = cell[1];
            currentCell = flushCell(map, context, lastCell, rowKind, void 0, currentCell);
            lastCell = [0, 0, 0, 0];
          }
          cell[2] = index2;
        }
      } else if (token.type === "tableCellDivider") {
        if (inFirstCellAwaitingPipe) {
          inFirstCellAwaitingPipe = false;
        } else {
          if (lastCell[1] !== 0) {
            cell[0] = cell[1];
            currentCell = flushCell(map, context, lastCell, rowKind, void 0, currentCell);
          }
          lastCell = cell;
          cell = [lastCell[1], index2, 0, 0];
        }
      }
    } else if (token.type === "tableHead") {
      afterHeadAwaitingFirstBodyRow = true;
      lastTableEnd = index2;
    } else if (token.type === "tableRow" || token.type === "tableDelimiterRow") {
      lastTableEnd = index2;
      if (lastCell[1] !== 0) {
        cell[0] = cell[1];
        currentCell = flushCell(map, context, lastCell, rowKind, index2, currentCell);
      } else if (cell[1] !== 0) {
        currentCell = flushCell(map, context, cell, rowKind, index2, currentCell);
      }
      rowKind = 0;
    } else if (rowKind && (token.type === "data" || token.type === "tableDelimiterMarker" || token.type === "tableDelimiterFiller")) {
      cell[3] = index2;
    }
  }
  if (lastTableEnd !== 0) {
    flushTableEnd(map, context, lastTableEnd, currentTable, currentBody);
  }
  map.consume(context.events);
  index2 = -1;
  while (++index2 < context.events.length) {
    const event = context.events[index2];
    if (event[0] === "enter" && event[1].type === "table") {
      event[1]._align = gfmTableAlign(context.events, index2);
    }
  }
  return events;
}
function flushCell(map, context, range, rowKind, rowEnd, previousCell) {
  const groupName = rowKind === 1 ? "tableHeader" : rowKind === 2 ? "tableDelimiter" : "tableData";
  const valueName = "tableContent";
  if (range[0] !== 0) {
    previousCell.end = Object.assign({}, getPoint(context.events, range[0]));
    map.add(range[0], 0, [["exit", previousCell, context]]);
  }
  const now = getPoint(context.events, range[1]);
  previousCell = {
    type: groupName,
    start: Object.assign({}, now),
    // Note: correct end is set later.
    end: Object.assign({}, now)
  };
  map.add(range[1], 0, [["enter", previousCell, context]]);
  if (range[2] !== 0) {
    const relatedStart = getPoint(context.events, range[2]);
    const relatedEnd = getPoint(context.events, range[3]);
    const valueToken = {
      type: valueName,
      start: Object.assign({}, relatedStart),
      end: Object.assign({}, relatedEnd)
    };
    map.add(range[2], 0, [["enter", valueToken, context]]);
    if (rowKind !== 2) {
      const start = context.events[range[2]];
      const end = context.events[range[3]];
      start[1].end = Object.assign({}, end[1].end);
      start[1].type = "chunkText";
      start[1].contentType = "text";
      if (range[3] > range[2] + 1) {
        const a = range[2] + 1;
        const b = range[3] - range[2] - 1;
        map.add(a, b, []);
      }
    }
    map.add(range[3] + 1, 0, [["exit", valueToken, context]]);
  }
  if (rowEnd !== void 0) {
    previousCell.end = Object.assign({}, getPoint(context.events, rowEnd));
    map.add(rowEnd, 0, [["exit", previousCell, context]]);
    previousCell = void 0;
  }
  return previousCell;
}
function flushTableEnd(map, context, index2, table2, tableBody) {
  const exits = [];
  const related = getPoint(context.events, index2);
  if (tableBody) {
    tableBody.end = Object.assign({}, related);
    exits.push(["exit", tableBody, context]);
  }
  table2.end = Object.assign({}, related);
  exits.push(["exit", table2, context]);
  map.add(index2 + 1, 0, exits);
}
function getPoint(events, index2) {
  const event = events[index2];
  const side = event[0] === "enter" ? "start" : "end";
  return event[1][side];
}

// node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
var tasklistCheck = {
  name: "tasklistCheck",
  tokenize: tokenizeTasklistCheck
};
function gfmTaskListItem() {
  return {
    text: {
      [91]: tasklistCheck
    }
  };
}
function tokenizeTasklistCheck(effects, ok3, nok) {
  const self = this;
  return open;
  function open(code2) {
    if (
      // Exit if there’s stuff before.
      self.previous !== null || // Exit if not in the first content that is the first child of a list
      // item.
      !self._gfmTasklistFirstContentOfListItem
    ) {
      return nok(code2);
    }
    effects.enter("taskListCheck");
    effects.enter("taskListCheckMarker");
    effects.consume(code2);
    effects.exit("taskListCheckMarker");
    return inside;
  }
  function inside(code2) {
    if (markdownLineEndingOrSpace(code2)) {
      effects.enter("taskListCheckValueUnchecked");
      effects.consume(code2);
      effects.exit("taskListCheckValueUnchecked");
      return close;
    }
    if (code2 === 88 || code2 === 120) {
      effects.enter("taskListCheckValueChecked");
      effects.consume(code2);
      effects.exit("taskListCheckValueChecked");
      return close;
    }
    return nok(code2);
  }
  function close(code2) {
    if (code2 === 93) {
      effects.enter("taskListCheckMarker");
      effects.consume(code2);
      effects.exit("taskListCheckMarker");
      effects.exit("taskListCheck");
      return after;
    }
    return nok(code2);
  }
  function after(code2) {
    if (markdownLineEnding(code2)) {
      return ok3(code2);
    }
    if (markdownSpace(code2)) {
      return effects.check({
        tokenize: spaceThenNonSpace
      }, ok3, nok)(code2);
    }
    return nok(code2);
  }
}
function spaceThenNonSpace(effects, ok3, nok) {
  return factorySpace(effects, after, "whitespace");
  function after(code2) {
    return code2 === null ? nok(code2) : ok3(code2);
  }
}

// node_modules/micromark-extension-gfm/index.js
function gfm(options) {
  return combineExtensions([
    gfmAutolinkLiteral(),
    gfmFootnote(),
    gfmStrikethrough(options),
    gfmTable(),
    gfmTaskListItem()
  ]);
}

// client.modules/markdown.js
var css = `
.lb .lb-article.ws-md{min-width:0;max-width:100%;line-height:1.78;overflow-wrap:anywhere;user-select:text}
.lb .ws-md :is(h2,h3,h4,h5,h6){font-size:1.02em;line-height:1.45;font-weight:650;margin:1.5em 0 .6em}
.lb .ws-md h2{font-size:1.48em}
.lb .ws-md h3{font-size:1.24em}
.lb .ws-md h4{font-size:1.1em}
.lb .ws-md p{white-space:pre-wrap;margin:0 0 .85em}
.lb .ws-md :is(ol,ul){margin:0 0 1em;padding-inline-start:1.65em;list-style:revert}
.lb .ws-md li :is(ol,ul,p){margin:0}
.lb .ws-md li+li{margin-top:.28em}
.lb .ws-md li.ws-md-check{list-style:none}
.lb .ws-md li.ws-md-check>p:first-child{display:inline}
.lb .ws-md input[type=checkbox]{margin:0 .55em 0 -1.55em;vertical-align:middle}
.lb .ws-md blockquote{margin:1em 0;padding:.7em 1em;background:var(--surface);border-inline-start:3px solid var(--accent,var(--fx-accent,currentColor));border-radius:0 7px 7px 0}
.lb .ws-md blockquote p{margin:.38em 0;line-height:1.95}
.lb .ws-md :is(blockquote,li)>:first-child,.lb .lb-article.ws-md>:first-child{margin-top:0}
.lb .ws-md :is(blockquote,li)>:last-child{margin-bottom:0}
.lb .ws-md hr{border:0;border-top:1px solid var(--line);margin:2em 0}
.lb .ws-md a{color:var(--accent,var(--fx-accent,currentColor));text-underline-offset:.18em;text-decoration-thickness:1px}
.lb .ws-md a:hover{text-decoration-thickness:2px}
.lb .ws-md mark{color:inherit;background:rgba(243,190,46,.23);border-radius:3px;padding:0 .1em}
.lb .ws-md code{font:.92em/1.6 var(--fx-mono,monospace);user-select:text}
.lb .ws-md :not(pre)>code{padding:.1em .32em;background:var(--surface);border:1px solid var(--line);border-radius:4px}
.lb .ws-md pre,.lb .ws-md-table{max-width:100%;overflow-x:auto;overscroll-behavior-inline:contain;border:1px solid var(--line);border-radius:8px;margin:.8em 0 1.25em}
.lb .ws-md pre{padding:.75em 1em;background:var(--surface)}
.lb .ws-md pre code{white-space:pre}
.lb .ws-md table{width:100%;border-spacing:0;border-collapse:separate;font-size:.96em;text-align:start}
.lb .ws-md :is(th,td){min-width:6.5em;vertical-align:top;padding:.58em .85em;line-height:1.65;white-space:pre-wrap}
.lb .ws-md th{text-align:inherit;background:var(--surface);font-weight:600}
.lb .ws-md td{border-top:1px solid var(--line)}
.lb .ws-md :is(th,td)+:is(th,td){border-inline-start:1px solid var(--line)}
.lb .ws-md .ws-md-note{font-size:.93em;color:var(--muted)}
`;
function inline(value) {
  const pieces = [];
  let start = 0;
  for (const m of value.matchAll(/\*\*([^\r\n*]{1,128}[:：])[ \t　]*\*\*|\*\*([^\r\n*]{1,256}[）】》」])\*\*(?=[\u3400-\u9fff])|==([^=\r\n]+)==/g)) {
    pieces.push(value.slice(start, m.index), h(m[3] ? "mark" : "strong", { key: m.index }, m[1] || m[2] || m[3]));
    start = m.index + m[0].length;
  }
  return start ? [...pieces, value.slice(start)] : value;
}
function href(value, base) {
  if (!value || value.startsWith("#")) return;
  try {
    const url = new URL(value, base);
    if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) return url.href;
  } catch {
  }
}
function table(node2, key, render) {
  const [head2, ...rows] = node2.children;
  const row5 = (r, index2, tag2 = "td") => {
    const cells = r.children.slice(0, node2.align.length).map((cell, i) => h(
      tag2,
      { key: i, scope: tag2 === "th" ? "col" : void 0, style: { textAlign: node2.align[i] || "start" } },
      cell.children.map(render)
    ));
    const missing = node2.align.length - cells.length;
    if (missing) cells.push(h("td", { key: "rest", colSpan: missing }));
    return h("tr", { key: index2 }, cells);
  };
  return h("div", { key, className: "ws-md-table" }, h(
    "table",
    null,
    h("thead", null, row5(head2, 0, "th")),
    h("tbody", null, rows.map((r, i) => row5(r, i)))
  ));
}
function renderPage(text4, key) {
  const tree = fromMarkdown(text4, { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] });
  const base = text4.match(/^来源　<(https:\/\/[^>\s]+)>\r?\n\r?\n/)?.[1];
  const refs = /* @__PURE__ */ new Map();
  function collect(n) {
    if (n.type === "definition" && !refs.has(n.identifier)) refs.set(n.identifier, n);
    n.children?.forEach(collect);
  }
  collect(tree);
  const tags = { paragraph: "p", strong: "strong", emphasis: "em", delete: "del", blockquote: "blockquote" };
  function render(n, key2) {
    const children = () => n.children?.map(render);
    if (tags[n.type]) return h(tags[n.type], { key: key2 }, children());
    switch (n.type) {
      case "heading":
        return h("h" + Math.min(6, n.depth + 1), { key: key2 }, children());
      case "text":
        return inline(n.value);
      case "break":
        return h("br", { key: key2 });
      case "thematicBreak":
        return h("hr", { key: key2 });
      case "inlineCode":
        return h("code", { key: key2 }, n.value);
      case "code":
        return h("pre", { key: key2 }, h("code", null, n.value));
      case "html":
        return /^<br\s*\/?>$/i.test(n.value) ? h("br", { key: key2 }) : n.value;
      case "list":
        return h(n.ordered ? "ol" : "ul", { key: key2, start: n.ordered ? n.start : void 0 }, children());
      case "listItem": {
        const task = typeof n.checked === "boolean";
        return h(
          "li",
          { key: key2, className: task ? "ws-md-check" : void 0 },
          task && h("input", { type: "checkbox", disabled: true, checked: n.checked }),
          children()
        );
      }
      case "table":
        return table(n, key2, render);
      case "footnoteReference":
        return h("sup", { key: key2 }, "[" + n.label + "]");
      case "footnoteDefinition":
        return h("div", { key: key2, className: "ws-md-note" }, "[" + n.label + "] ", children());
      case "link":
      case "linkReference":
      case "image":
      case "imageReference": {
        const dest = n.identifier ? refs.get(n.identifier) : n;
        const url = href(dest?.url, base);
        const label2 = n.type.startsWith("image") ? "\u56FE\u7247 \xB7 " + (n.alt || "\u67E5\u770B\u539F\u56FE") : children();
        if (!url) return h(Fragment, { key: key2 }, label2);
        return h("a", { key: key2, href: url, title: dest.title, target: "_blank", rel: "noopener noreferrer" }, label2);
      }
      default:
        return null;
    }
  }
  return h(Fragment, { key }, key > 0 && h("hr"), tree.children.map(render));
}
function Article({ text: text4 = "" }) {
  const blocks = useMemo(() => {
    const pages = text4.startsWith("\u6765\u6E90\u3000<https://") ? text4.split(/\n\n---\n\n(?=来源　<https:\/\/[^>\s]+>\n\n)/) : [text4];
    try {
      return pages.map((page, i) => renderPage(page, i));
    } catch {
      return h("p", null, text4);
    }
  }, [text4]);
  return h(Fragment, null, h("style", null, css), h("article", { className: "lb-article ws-md" }, blocks));
}

// client.modules/views.js
var button = (text4, onClick, className = "", props = {}) => h2("button", { type: "button", className, onClick, ...props }, text4);
var labels = { ready: "\u5DF2\u8BC6\u522B\u94FE\u63A5", invalid: "\u94FE\u63A5\u65E0\u6548", ambiguous: "\u5F85\u9009\u94FE\u63A5", missing: "\u6682\u65E0\u94FE\u63A5" };
var example = {
  title: "\u767B\u5F55\u9875 \xB7 \u9A8C\u8BC1\u7801\u91CD\u53D1",
  text: "# \u9A8C\u8BC1\u7801\u91CD\u53D1\n\n\u7528\u6237\u8F93\u5165\u624B\u673A\u53F7\u540E\u53EF\u83B7\u53D6\u77ED\u4FE1\u9A8C\u8BC1\u7801\u3002\n\n## \u4EA4\u4E92\u89C4\u5219\n\n- \u53D1\u9001\u6210\u529F\u540E\u5F00\u59CB 60 \u79D2\u5012\u8BA1\u65F6\u3002\n- \u5012\u8BA1\u65F6\u671F\u95F4\u7981\u7528\u91CD\u53D1\u6309\u94AE\u3002\n- \u53D1\u9001\u5931\u8D25\u65F6\u4FDD\u7559\u624B\u673A\u53F7\uFF0C\u5141\u8BB8\u91CD\u8BD5\u3002\n\n## \u9A8C\u6536\u6807\u51C6\n\n\u5207\u6362\u5230\u540E\u53F0\u518D\u8FD4\u56DE\u65F6\uFF0C\u5269\u4F59\u79D2\u6570\u51C6\u786E\u3002\n\n## \u8BBE\u8BA1\u7A3F\n\n[\u767B\u5F55\u6D41\u7A0B\uFF08\u6F14\u793A\u5730\u5740\uFF09](https://www.figma.com/design/workshopExample/Login?node-id=42-8)"
};
function mark() {
  return h2(
    "span",
    { className: "lb-logo", "aria-hidden": true },
    h2(
      "svg",
      { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinejoin: "round" },
      h2("path", { d: "M4 5h11v14H4zM9 9V3h11v14h-2M7 15l3-3 2 2" })
    )
  );
}
function Empty({ hasProject, open }) {
  return h2(
    "section",
    { className: "lb-empty lb-stack" },
    h2(
      "svg",
      { viewBox: "0 0 220 138", "aria-hidden": true, fill: "none", strokeWidth: 1.6, stroke: "var(--accent)" },
      h2("ellipse", { cx: 110, cy: 119, rx: 83, ry: 10, fill: "var(--soft)", stroke: "none" }),
      h2(
        "g",
        { transform: "rotate(-12 90 70)" },
        h2("rect", { x: 46, y: 22, width: 79, height: 95, rx: 9, fill: "var(--soft)" }),
        h2("path", { d: "M58 40h33M58 49h23M58 59h37M58 69h41M58 78h32" })
      ),
      h2(
        "g",
        { transform: "rotate(7 132 65)" },
        h2("rect", { x: 88, y: 14, width: 79, height: 102, rx: 9, fill: "var(--paper)" }),
        h2("rect", { x: 99, y: 26, width: 57, height: 41, rx: 5, fill: "var(--soft)" }),
        h2("circle", { cx: 140, cy: 38, r: 4, fill: "var(--accent)" }),
        h2("path", { d: "M100 59l17-17 14 13 8-7 16 14M100 80h53M100 90h38M100 100h23" })
      ),
      h2("path", { d: "M182 21v16m-8-8h16M33 72v12m-6-6h12", strokeLinecap: "round" }),
      h2("circle", { cx: 161, cy: 98, r: 16, fill: "var(--accent)" }),
      h2("path", { d: "M153 98l6 6 10-12", stroke: "var(--paper)", strokeWidth: 2.5 })
    ),
    h2("h1", null, hasProject ? "\u6DFB\u52A0\u7B2C\u4E00\u4EFD\u9700\u6C42" : "\u628A\u672C\u5730\u5DE5\u7A0B\u63A5\u5165 workshop"),
    h2("p", null, hasProject ? "\u7C98\u8D34 Docmost \u94FE\u63A5\u6216\u5BFC\u5165 Markdown\uFF0Cworkshop \u4F1A\u8BC6\u522B\u8BBE\u8BA1\u94FE\u63A5\uFF0C\u5E76\u4E3A\u6BCF\u6B21\u4FEE\u6539\u4FDD\u7559\u72EC\u7ACB\u7248\u672C\u3002" : "\u4ECE\u672C\u5730\u76EE\u5F55\u3001Git \u4ED3\u5E93\u6216\u5DF2\u6709 Agent \u5DE5\u7A0B\u5BFC\u5165\uFF0C\u81EA\u52A8\u8BC6\u522B\u6280\u672F\u6808\u548C\u5F00\u53D1\u89C4\u8303\uFF0C\u7ED1\u5B9A\u5DE5\u7A0B\u540E\u5373\u53EF\u7BA1\u7406\u9700\u6C42\u3002"),
    h2(
      "div",
      { className: "lb-row lb-wrap" },
      button(hasProject ? "\uFF0B \u65B0\u5EFA\u9700\u6C42" : "\u5BFC\u5165\u9879\u76EE", () => open(hasProject ? "import" : "bring"), "lb-primary"),
      !hasProject && button("\u521B\u5EFA\u7A7A\u767D\u9879\u76EE", () => open("project")),
      button("\u8BD5\u7528\u793A\u4F8B\u9700\u6C42", () => open("example"))
    ),
    h2("small", null, "\u8D44\u6599\u4FDD\u5B58\u5728\u5F53\u524D Flowx \u4E3B\u673A")
  );
}
function Modal({ mode, doc, close, submit, error, busy, project }) {
  const dialog = useRef(null), file = useRef(null);
  const update = mode === "update", demo = mode === "example";
  const [title, setTitle] = useState(update ? doc.title : demo ? example.title : "");
  const [text4, setText] = useState(update ? doc.text : demo ? example.text : "");
  const [fileError, setFileError] = useState("");
  const creating = mode === "project";
  const [name, setName] = useState(demo ? "\u793A\u4F8B\u9879\u76EE" : "");
  useEffect(() => {
    const node2 = dialog.current;
    node2.showModal();
    return () => node2.close();
  }, []);
  const heading = creating ? "\u521B\u5EFA\u9879\u76EE" : update ? "\u6DFB\u52A0\u65B0\u7248\u672C" : demo ? "\u8BD5\u7528\u793A\u4F8B\u9700\u6C42" : "\u65B0\u5EFA\u9700\u6C42";
  async function read2(event) {
    const picked = event.target.files[0];
    if (!picked) return;
    event.target.value = "";
    setFileError("");
    try {
      const value = new TextDecoder("utf-8", { fatal: true }).decode(await picked.arrayBuffer());
      setText(value);
      if (!title) setTitle(picked.name.replace(/\.(md|markdown|txt)$/i, "").slice(0, 120));
    } catch (e) {
      setFileError(e.message || "\u8BF7\u4F7F\u7528 UTF-8 \u6587\u4EF6");
    }
  }
  return h2(
    "dialog",
    { ref: dialog, "aria-label": heading, onCancel: (e) => {
      e.preventDefault();
      if (!busy) close();
    } },
    h2(
      "form",
      { className: "lb-stack", onSubmit: (e) => {
        e.preventDefault();
        if (!busy) submit({ name, title, text: text4 });
      } },
      h2(
        "div",
        { className: "lb-row" },
        h2("h2", { className: "lb-grow" }, heading),
        button("\u5173\u95ED", close, "lb-quiet", { disabled: busy })
      ),
      (creating || !project) && h2("label", null, "\u9879\u76EE\u540D\u79F0", h2("input", {
        value: name,
        required: true,
        maxLength: 64,
        placeholder: "\u4F8B\u5982 \xB7 \u79FB\u52A8\u7AEF\u4EA7\u54C1",
        onChange: (e) => setName(e.target.value)
      })),
      !creating && h2("label", null, "\u9700\u6C42\u6807\u9898", h2("input", {
        value: title,
        required: true,
        disabled: update,
        maxLength: 120,
        placeholder: "\u4F8B\u5982 \xB7 \u4F1A\u8BDD\u5217\u8868\u6539\u7248",
        onChange: (e) => setTitle(e.target.value)
      })),
      !creating && h2(
        "div",
        null,
        h2(
          "div",
          { className: "lb-row" },
          h2("label", { htmlFor: "lb-text", className: "lb-grow" }, "\u9700\u6C42\u6B63\u6587"),
          h2("input", { ref: file, type: "file", hidden: true, accept: ".md,.markdown,.txt", onChange: read2 }),
          button("\u5BFC\u5165 Markdown", () => file.current.click(), "lb-quiet lb-accent")
        ),
        h2("textarea", { id: "lb-text", value: text4, required: true, rows: 10, placeholder: "\u7C98\u8D34\u6B63\u6587\uFF0C\u7528\u300C\u8BBE\u8BA1\u7A3F\u300D\u6807\u8BB0 Figma \u8282\u70B9\u94FE\u63A5\u3002", onChange: (e) => setText(e.target.value) }),
        h2("small", null, demo ? "\u6F14\u793A\u94FE\u63A5\u4E3A\u865A\u6784\u6570\u636E\uFF0C\u63D0\u4EA4\u540E\u4F1A\u4FDD\u5B58\u5230\u9879\u76EE\u3002" : "\u652F\u6301 UTF-8 Markdown \u548C\u7EAF\u6587\u672C\u3002")
      ),
      (fileError || error) && h2("p", { className: "lb-error", role: "alert" }, fileError || error),
      h2(
        "div",
        { className: "lb-row" },
        h2("span", { className: "lb-grow lb-muted" }, update ? "\u6B63\u6587\u76F8\u540C\u5C06\u6CBF\u7528\u5F53\u524D\u7248\u672C\u3002" : ""),
        h2("button", { className: "lb-primary", disabled: busy }, busy ? "\u4FDD\u5B58\u4E2D\u2026" : creating ? "\u521B\u5EFA\u9879\u76EE" : update ? "\u4FDD\u5B58\u7248\u672C" : "\u4FDD\u5B58\u9700\u6C42")
      )
    )
  );
}
function Design({ doc, select, busy }) {
  return h2(
    "section",
    { className: "lb-panel lb-stack" },
    h2("div", { className: "lb-row lb-wrap" }, h2("h3", { className: "lb-grow" }, "Figma"), h2("span", { className: "lb-chip" }, labels[doc.status])),
    doc.links.invalid.length > 0 && h2("p", { className: "lb-error" }, "\u7B2C " + doc.links.invalid.slice(0, 10).join("\u3001") + " \u884C\u542B\u65E0\u6548\u94FE\u63A5\uFF0C\u8BF7\u590D\u5236\u6240\u9009\u8282\u70B9\u7684\u94FE\u63A5\u3002"),
    !doc.links.candidates.length && h2("p", null, "\u53EF\u4EE5\u5728\u65B0\u7248\u672C\u6B63\u6587\u4E2D\u6DFB\u52A0\u8BBE\u8BA1\u7A3F\u7684 Figma \u8282\u70B9\u94FE\u63A5\u3002"),
    doc.links.candidates.map((t) => h2(
      "div",
      { key: t.url, className: "lb-rule" },
      h2("small", null, "\u7B2C " + t.lines.slice(0, 5).join("\u3001") + " \u884C" + (t.explicit ? " \xB7 \u8BBE\u8BA1\u7A3F" : "")),
      h2("p", null, t.fileKey + " / " + t.nodeId),
      h2(
        "div",
        { className: "lb-row lb-wrap" },
        h2("a", { href: t.url, target: "_blank", rel: "noopener noreferrer" }, "\u6253\u5F00 Figma \u2197"),
        t.url === doc.target ? h2("small", { className: "lb-accent" }, "\u5F53\u524D\u76EE\u6807") : button("\u9009\u4E3A\u76EE\u6807", () => select(t.url), "", { disabled: busy })
      )
    )),
    doc.links.candidates.length > 0 && h2("small", null, "\u5728\u300C\u8BBE\u8BA1\u8D44\u6599\u300D\u4E2D\u67E5\u770B\u5DF2\u91C7\u96C6\u7684\u8BBE\u8BA1\u7A3F\u3002")
  );
}
function Difference({ doc }) {
  const result = useMemo2(() => doc.previous && compare(doc.previous.text, doc.text), [doc]);
  if (!result) return h2("p", null, "\u8FD9\u662F\u9996\u4E2A\u7248\u672C\uFF0C\u6DFB\u52A0\u65B0\u7248\u672C\u540E\u53EF\u6BD4\u8F83\u53D8\u5316\u3002");
  return h2(
    "div",
    { className: "lb-stack" },
    h2("h3", null, "r" + (doc.revision - 1) + " \u2192 r" + doc.revision),
    h2("div", { className: "lb-panel" }, doc.previous.target === doc.target ? "\u8BBE\u8BA1\u76EE\u6807\u672A\u53D8" : "\u8BBE\u8BA1\u76EE\u6807\u5DF2\u53D8\u66F4\uFF1A" + (doc.previous.target || "\u672A\u6307\u5B9A") + " \u2192 " + (doc.target || "\u672A\u6307\u5B9A")),
    h2("small", null, result.block ? "\u5927\u6BB5\u53D8\u66F4\uFF0C\u6309\u6574\u6BB5\u5C55\u793A" : "\u4EC5\u5C55\u793A\u4FEE\u6539\u7684\u884C\uFF0C\u7EA2\u8272\u4E3A\u79FB\u9664\uFF0C\u7EFF\u8272\u4E3A\u65B0\u589E\u3002"),
    h2("div", null, result.edits.map(({ type, text: text4, line }) => h2("div", {
      key: type + line,
      className: "lb-change " + (type === "+" ? "lb-plus" : "lb-minus")
    }, type + " " + line + "\u3000" + text4)))
  );
}
function Content({ tab, doc, busy, select }) {
  if (tab === "\u7248\u672C\u5BF9\u6BD4") return h2(Difference, { doc });
  return h2(
    "div",
    { className: "lb-reader" },
    (doc.links.invalid.length > 0 || doc.links.candidates.length > 1) && h2(
      "details",
      { className: "lb-targets" },
      h2("summary", null, "Figma \u94FE\u63A5 \xB7 " + doc.links.candidates.length + (doc.links.invalid.length ? " \xB7 \u6709\u65E0\u6548\u94FE\u63A5" : " \u4E2A")),
      h2(Design, { doc, select, busy })
    ),
    doc.sourceUrl && !doc.text.startsWith("\u6765\u6E90\u3000<https://") && h2("p", null, h2("a", { href: doc.sourceUrl, target: "_blank", rel: "noopener noreferrer" }, "\u6765\u6E90\u6587\u6863")),
    h2(Article, { text: doc.text })
  );
}

// client.modules/http.js
async function request(path2, body, signal) {
  const timeout = AbortSignal.timeout(path2 === "project/preview" || path2 === "manual/refresh" || path2 === "launch/submit" ? 33e4 : ["docmost/connect", "docmost/restore"].includes(path2) ? 13e4 : 6e4);
  const response = await fetch("/api/workshop/" + path2, {
    method: body === void 0 ? "GET" : "POST",
    ...body === void 0 ? {} : { body, headers: { "content-type": "application/json", ...path2 === "capture/browser" || path2.startsWith("skills/") || path2.startsWith("docmost/") || path2.startsWith("manual/") || path2.startsWith("launch/") ? { "x-flowx-apps": "1" } : {} } },
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout
  });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw Error(data?.error?.message || "\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5 \xB7 " + response.status);
  }
  return response.json();
}
function api(path2, values = {}) {
  return request(path2 + "?" + new URLSearchParams(values));
}
var digest = async (bytes) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)), (n) => n.toString(16).padStart(2, "0")).join("");
async function post(path2, values, options = {}) {
  const text4 = JSON.stringify(values);
  const send2 = (route, data) => request(route, JSON.stringify(data), options.signal);
  const document4 = ["import", "launch/submit"].includes(path2);
  if (text4.length < 256 * 1024 || !document4 && !["capture/finish", "design/import", "design/patch", "manual/slice"].includes(path2)) return request(path2, text4, options.signal);
  const bytes = new TextEncoder().encode(text4);
  if (!document4 && bytes.length > 66 * 1024 * 1024) throw Error("\u8D44\u6599\u5305\u8FC7\u5927\uFF0C\u8BF7\u6309\u6D41\u7A0B\u62C6\u5206");
  const hash = await digest(bytes);
  const { partSize, next } = await send2("upload/start", { path: path2, digest: hash, size: bytes.length });
  for (let i = next; i * partSize < bytes.length; i++) {
    const part = bytes.subarray(i * partSize, (i + 1) * partSize);
    let data = "";
    for (let j = 0; j < part.length; j += 8192) data += String.fromCharCode(...part.subarray(j, j + 8192));
    await send2("upload/part", { digest: hash, index: i, data: btoa(data), checksum: await digest(part) });
    await options.onProgress?.(Math.min(100, Math.floor(100 * (i + 1) * partSize / bytes.length)));
  }
  return send2(path2, { uploadDigest: hash });
}

// client.modules/source-refresh.js
function refreshButton(state, onClick, busy) {
  const pending = state?.kind === "pending";
  const label2 = pending ? "\u5237\u65B0\u4E2D\u2026" : state?.kind === "failed" ? "\u91CD\u8BD5\u5237\u65B0" : "\u624B\u52A8\u5237\u65B0";
  return button(
    h3(
      "span",
      null,
      h3(
        "svg",
        { "aria-hidden": true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" },
        h3("path", { d: "M20 10a8 8 0 1 0-1.1 6M20 4v6h-6" })
      ),
      label2
    ),
    onClick,
    "lb-primary lb-refresh",
    { disabled: busy, "aria-busy": pending, title: "\u91CD\u65B0\u8BFB\u53D6 Docmost \u9700\u6C42\u6B63\u6587\u53CA\u5173\u8054\u6587\u6863" }
  );
}
function Reading({ job }) {
  const [page, setPage] = useState2({});
  const [elapsed, tick] = useState2(0);
  useEffect2(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timer;
    const clock = setInterval(() => tick(Math.floor((performance.now() - job.start) / 1e3)), 1e3);
    async function poll() {
      try {
        const result = await post("manual/refresh-progress", job.ref, { signal });
        if (!signal.aborted && result.index) setPage(result);
      } catch {
      }
      if (!signal.aborted) timer = setTimeout(poll, 800);
    }
    timer = setTimeout(poll, 350);
    return () => {
      controller.abort();
      clearInterval(clock);
      clearTimeout(timer);
    };
  }, [job]);
  const stage = !page.index ? "\u6B63\u5728\u8FDE\u63A5 Docmost" : page.index === 1 ? "\u6B63\u5728\u8BFB\u53D6\u9700\u6C42\u6B63\u6587" : "\u5DF2\u8BFB " + page.read + " \u9875\uFF0C\u6B63\u5728\u8BFB\u53D6\u5173\u8054\u9875 " + (page.index - 1) + "/" + (page.total - 1);
  return h3("span", null, stage, h3("span", { "aria-hidden": true }, " \xB7 " + elapsed + " \u79D2"));
}
function RefreshStatus({ state, created }) {
  const dialog = useRef2(null);
  const imported = "\u5BFC\u5165\u4E8E " + new Date(created).toLocaleString("zh-CN");
  const failed = state?.kind === "failed";
  const summary2 = failed ? state.detail.replace(/^无法完整读取 https:\/\/\S+ · /, "") : state?.detail;
  return h3(
    "div",
    { className: "lb-refresh-info", title: imported },
    h3(
      "span",
      { className: "lb-truncate", role: "status", "aria-live": "polite", "aria-atomic": true, "data-kind": state?.kind },
      !state ? imported : state.kind === "pending" ? h3(Reading, { job: state }) : h3("span", null, h3("b", null, state.label), " \xB7 ", summary2)
    ),
    failed && button("\u67E5\u770B\u8BE6\u60C5", () => dialog.current.showModal(), "lb-quiet"),
    failed && h3(
      "dialog",
      { ref: dialog, "aria-label": state.label },
      h3(
        "div",
        { className: "lb-stack" },
        h3("h2", null, state.label),
        h3("p", { className: "lb-error" }, state.detail),
        button("\u5173\u95ED", () => dialog.current.close())
      )
    )
  );
}

// client.modules/project-tree.js
import { createElement as h4, useLayoutEffect, useRef as useRef3, useState as useState3 } from "react";
function icon(path2, size2 = 16) {
  return h4("svg", {
    width: size2,
    height: size2,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true
  }, h4("path", { d: path2 }));
}
function summary(row5) {
  const date2 = new Date(row5.archived || row5.created).toLocaleDateString("zh-CN");
  return "r" + row5.revision + " \xB7 " + date2 + " \xB7 " + (row5.archived ? "\u5DF2\u5F52\u6863" : labels[row5.status] || "");
}
function ProjectTree({ lib, doc, busy, search: search2, setSearch, create, choose }) {
  const list2 = useRef3(null);
  const [expanded, expand] = useState3(() => /* @__PURE__ */ new Set([lib.project]));
  const [hidden, hide] = useState3(() => /* @__PURE__ */ new Set());
  const query = search2.trim().toLowerCase();
  const groups2 = lib.projects.map((project) => {
    const rows = project.id === lib.project ? lib.documents : lib.otherDocuments?.[project.id] || [];
    const match = project.name.toLowerCase().includes(query);
    return { project, match, rows: match ? rows : rows.filter((row5) => row5.title.toLowerCase().includes(query)) };
  }).filter((group) => group.match || group.rows.length);
  useLayoutEffect(() => {
    expand((prev) => prev.has(lib.project) ? prev : new Set(prev).add(lib.project));
  }, [lib.project, doc?.id, lib.archived]);
  useLayoutEffect(() => {
    if (!query) hide(/* @__PURE__ */ new Set());
  }, [query]);
  useLayoutEffect(() => {
    const panel = list2.current;
    const current = panel.querySelector(".lb-doc[aria-current=true]") || panel.querySelector(".ws-folder.is-current");
    if (!current || query) return;
    const box = panel.getBoundingClientRect(), rect = current.getBoundingClientRect();
    if (rect.top < box.top) panel.scrollTop += rect.top - box.top;
    else if (rect.bottom > box.bottom) panel.scrollTop += rect.bottom - box.bottom;
  }, [lib.project, doc?.id, lib.archived, query]);
  function folder({ project, rows }) {
    const { name, id } = project;
    const active3 = lib.project === id;
    const open = query ? !hidden.has(id) : expanded.has(id);
    const toggle = () => {
      const update = query ? hide : expand;
      update((prev) => {
        const next = new Set(prev);
        if (!next.delete(id)) next.add(id);
        return next;
      });
    };
    const groupId = "ws-children-" + id;
    return h4(
      "section",
      { key: id, className: "ws-group", "aria-label": name },
      h4(
        "div",
        { className: "ws-folder" + (active3 ? " is-current" : "") },
        button(icon(open ? "m6 9 6 6 6-6" : "m9 6 6 6-6 6", 15), toggle, "ws-toggle", {
          "aria-label": (open ? "\u6536\u8D77" : "\u5C55\u5F00") + name,
          "aria-expanded": open,
          "aria-controls": groupId
        }),
        button(
          h4(
            "span",
            { className: "ws-folder-name" },
            icon("M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm0 2h18", 17),
            h4("span", { className: "lb-truncate" }, name),
            h4("small", null, rows.length)
          ),
          () => active3 ? toggle() : choose(id),
          "ws-project",
          {
            disabled: busy,
            title: name,
            "aria-label": name + "\uFF0C" + rows.length + " \u4EFD\u9700\u6C42",
            "aria-current": active3 ? "location" : void 0
          }
        ),
        !lib.archived && button(icon("M5 12h14M12 5v14", 16), () => create(id), "ws-add", {
          disabled: busy,
          title: "\u5728\u6B64\u9879\u76EE\u65B0\u5EFA\u9700\u6C42",
          "aria-label": "\u5728" + name + "\u65B0\u5EFA\u9700\u6C42"
        })
      ),
      h4(
        "div",
        { id: groupId, className: "ws-children", hidden: !open },
        open && !rows.length && h4("small", null, lib.archived ? "\u6682\u65E0\u5F52\u6863\u9700\u6C42" : "\u6682\u65E0\u9700\u6C42"),
        open && rows.map((row5) => {
          const meta = summary(row5);
          return button(
            h4("span", null, h4("span", { className: "lb-truncate" }, row5.title), h4("small", { className: "lb-truncate" }, meta)),
            () => choose(id, row5),
            "lb-doc",
            {
              key: row5.id,
              title: row5.title + " \xB7 " + meta,
              "aria-current": active3 && doc?.id === row5.id,
              disabled: busy
            }
          );
        })
      )
    );
  }
  return h4(
    "aside",
    { className: "lb lb-side", "aria-label": "\u9879\u76EE\u4E0E\u9700\u6C42" },
    h4(
      "div",
      { className: "lb-row" },
      h4("h3", { className: "lb-grow" }, lib.archived ? "\u5DF2\u5F52\u6863" : "\u9879\u76EE", h4("small", null, lib.projects.length)),
      lib.project && !lib.archived && button("\uFF0B \u65B0\u5EFA\u9700\u6C42", () => create(lib.project), "lb-primary", { disabled: busy })
    ),
    h4("input", {
      type: "search",
      value: search2,
      placeholder: "\u641C\u7D22\u9879\u76EE\u6216\u9700\u6C42",
      "aria-label": "\u641C\u7D22\u9879\u76EE\u6216\u9700\u6C42",
      onChange: (e) => {
        hide(/* @__PURE__ */ new Set());
        setSearch(e.target.value);
      }
    }),
    h4(
      "div",
      { className: "lb-list", ref: list2 },
      groups2.length ? groups2.map(folder) : h4("small", null, query ? "\u6CA1\u6709\u5339\u914D\u7684\u9879\u76EE\u6216\u9700\u6C42" : "\u5BFC\u5165\u9879\u76EE\u540E\uFF0C\u9700\u6C42\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002")
    )
  );
}

// docmost-page.mjs
function pageLocation(raw, base) {
  let u;
  try {
    u = new URL(raw, base);
  } catch {
    return;
  }
  if (u.protocol !== "https:" || u.username || u.password) return;
  return u;
}
function pageKey(url, origin) {
  if (url?.origin !== origin) return;
  const path2 = url.pathname.match(/^\/s\/[^/]+\/p\/([^/]+)\/?$/);
  if (!path2) return;
  let name;
  try {
    name = decodeURIComponent(path2[1]);
  } catch {
    return;
  }
  const slug = name.match(/(?:^|-)([a-zA-Z0-9_]+)$/)?.[1];
  if (!slug) return;
  return { slug, url: origin + url.pathname.replace(/\/$/, "") };
}

// client.modules/build-option.js
import { createElement as h5 } from "react";
function BuildOption({ checked, change, disabled, launch = false }) {
  return h5(
    "div",
    { style: { display: "grid", gap: 4, minWidth: 0 } },
    h5(
      "label",
      { style: { display: "flex", alignItems: "center", gap: 8, cursor: disabled ? "default" : "pointer" } },
      h5("input", {
        type: "checkbox",
        checked,
        disabled,
        onChange: (e) => change(e.target.checked),
        style: { width: 16, height: 16, minHeight: 0, margin: 0, padding: 0, flex: "none", accentColor: "var(--accent)" }
      }),
      "\u6784\u5EFA\u4E0E\u6D4B\u8BD5",
      launch && h5("small", null, "\u4EC5\u7528\u4E8E\u300C\u521B\u5EFA\u5E76\u8FD0\u884C\u300D")
    ),
    h5("small", { style: { lineHeight: 1.55 } }, "\u9ED8\u8BA4\u53EA\u505A\u9759\u6001\u6821\u9A8C\uFF0C\u4ECD\u7F16\u5199\u5355\u5143\u6D4B\u8BD5\u3001\u7528\u8F7B\u91CF\u811A\u672C\u9A8C\u8BC1\u903B\u8F91\u3002\u52FE\u9009\u540E\u989D\u5916\u6784\u5EFA\u5DE5\u7A0B\u5E76\u8FD0\u884C\u6D4B\u8BD5\uFF0C\u8017\u65F6\u8F83\u957F\u3002")
  );
}

// client.modules/new-requirement.js
import { createElement as h6, useEffect as useEffect3, useRef as useRef4, useState as useState4 } from "react";
var css2 = `
.lb dialog.ws-launch[open]{display:flex;flex-direction:column;max-height:min(92vh,950px);overflow:hidden;padding:0;margin-block-start:max(4vh,calc((100vh - 950px)/2))}
.lb .ws-launch form{display:flex;flex-direction:column;min-height:0}
.lb .ws-launch .ws-fields{display:flex;flex-direction:column;gap:16px;padding:4px 22px 18px;overflow:auto;scrollbar-gutter:stable}
.lb .ws-launch :is(input,select){width:100%;max-width:100%;font-weight:400}
.lb .ws-launch textarea{min-height:114px;height:18vh;max-height:38vh;line-height:1.6}
.lb .ws-launch .ws-pair{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:12px}
.lb .ws-launch .ws-bar{display:flex;align-items:center;gap:8px;min-width:0}
.lb .ws-launch .ws-head,.lb .ws-launch .ws-foot{padding:16px 22px;flex:none}
.lb .ws-launch .ws-foot{justify-content:flex-end;flex-wrap:wrap;padding-top:12px}
.lb .ws-launch button[aria-disabled=true]{opacity:.56;cursor:default}
.lb .ws-launch .ws-foot .lb-primary{font-weight:600}
.lb .ws-launch .ws-foot button{padding-inline:14px}
.lb .ws-launch .ws-head h2{outline:none}
.lb .ws-launch .ws-fields>*{flex-shrink:0}
@media(max-height:680px){.lb .ws-launch .ws-fields{gap:10px;padding-bottom:10px}.lb .ws-launch .ws-head{padding-block:10px}}
.lb .ws-launch .ws-choice{display:grid;gap:8px;min-width:0}
.lb .ws-launch small{line-height:1.55;overflow-wrap:anywhere}
.lb .ws-launch .ws-explain{font-size:13px;margin:0;line-height:1.65}
.lb .ws-launch .ws-explain strong{color:var(--accent)}
.lb .ws-launch .ws-options{border-top:1px solid var(--line);min-width:0}
.lb .ws-launch .ws-options summary{padding:12px 0;font-weight:600}
.lb .ws-launch .ws-options summary small{font-weight:400;margin-left:8px}
.lb .ws-launch .ws-options .ws-choice{gap:12px}
.lb .ws-launch .ws-auto{background:var(--soft);padding:9px 22px;flex:none;display:block;height:min(15vh,4.6em);overflow:auto;scrollbar-gutter:stable}
@media(max-width:530px){.lb .ws-launch .ws-pair{grid-template-columns:minmax(0,1fr)}}
`;
var field = (title, control) => h6("label", null, title, control);
var option = (value, label2) => h6("option", { key: value, value }, label2);
var row = (...children) => h6("div", { className: "ws-bar" }, ...children);
function sourceProblem(markdown, text4, url) {
  if (markdown) {
    if (!text4.trim()) return "\u8BF7\u7C98\u8D34\u9700\u6C42\u6B63\u6587\u6216\u5BFC\u5165 Markdown \u6587\u4EF6\u3002";
    if (text4.includes("\0")) return "\u6B63\u6587\u542B\u65E0\u6548\u5B57\u7B26\uFF0C\u8BF7\u5BFC\u5165 UTF-8 \u7EAF\u6587\u672C\u6587\u4EF6\u3002";
    return "";
  }
  const raw = url.trim();
  if (!raw) return "\u8BF7\u7C98\u8D34 Docmost \u9875\u9762\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u300C\u7C98\u8D34\u6B63\u6587\u300D\u3002";
  if (raw.length > 4096) return "\u6587\u6863\u94FE\u63A5\u8D85\u8FC7 4096 \u4E2A\u5B57\u7B26\uFF0C\u8BF7\u590D\u5236\u8F83\u77ED\u7684\u9875\u9762\u94FE\u63A5\u3002";
  const page = pageLocation(raw);
  if (!page || !pageKey(page, page.origin)) return "\u8BF7\u4F7F\u7528\u5B8C\u6574\u7684 Docmost \u9875\u9762\u94FE\u63A5\uFF0C\u683C\u5F0F\u4E3A https://\u7AD9\u70B9/s/\u7A7A\u95F4/p/\u9875\u9762\u3002";
  return "";
}
function Picker({ value, change, busy, action: action2, pending, working }) {
  const [search2, edit] = useState4("");
  const [page, set] = useState4({ items: [] });
  const loading = !!pending;
  const seq = useRef4(0);
  async function load(cursor) {
    const ticket = ++seq.current;
    working(true);
    if (!cursor) change("");
    try {
      const found = await post("manual/sessions", { search: search2.trim(), cursor });
      if (seq.current === ticket) set(cursor ? { ...found, items: [...page.items, ...found.items] } : found);
    } catch (e) {
      if (seq.current === ticket) {
        set({ items: [], warning: e.message });
        change("");
      }
    } finally {
      if (seq.current === ticket) working(false);
    }
  }
  useEffect3(() => {
    void load();
    return () => {
      seq.current++;
      working(false);
    };
  }, []);
  return h6(
    "div",
    { className: "ws-choice" },
    row(
      h6("input", {
        type: "search",
        "aria-label": "\u6309\u4F1A\u8BDD\u6807\u9898\u641C\u7D22",
        placeholder: "\u6309\u4F1A\u8BDD\u6807\u9898\u641C\u7D22",
        value: search2,
        disabled: busy,
        maxLength: 512,
        onChange: (e) => edit(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (!loading) void load();
          }
        }
      }),
      action2(loading ? "\u8BFB\u53D6\u4E2D\u2026" : "\u641C\u7D22", () => load(), "", pending)
    ),
    h6(
      "select",
      { "aria-label": "\u9009\u62E9\u5DF2\u6709\u4F1A\u8BDD", value, disabled: busy || loading, onChange: (e) => change(e.target.value) },
      option("", "\u9009\u62E9\u5DF2\u6709\u4F1A\u8BDD"),
      page.items.map((t) => option(t.value, t.label + " \xB7 " + t.value.slice(-8)))
    ),
    value && h6("small", null, page.items.find((t) => t.value === value)?.description),
    page.next && action2("\u52A0\u8F7D\u66F4\u591A", () => load(page.next), "lb-quiet", pending),
    page.warning && h6("small", null, page.warning)
  );
}
function NewRequirement({ project, projects, close, busy, error, submit }) {
  const dialog = useRef4(null), file = useRef4(null), last = useRef4(null), readSeq = useRef4(0);
  const [selected, select] = useState4(project);
  const [title, setTitle] = useState4(""), [url, setUrl] = useState4(""), [text4, setText] = useState4("");
  const [markdown, changeSource] = useState4(false), [reading, readBusy] = useState4(false);
  const [options, setOptions] = useState4(null), [failure, fail] = useState4("");
  const [workflow, choose] = useState4(""), [mode, execution] = useState4("confirm");
  const [manual, sessionMode] = useState4(false), [threadId, session] = useState4("");
  const [verify, setVerify] = useState4(false);
  const [working, setWorking] = useState4("");
  const [notice, show] = useState4(null);
  const [loadingSessions, setLoadingSessions] = useState4(false);
  const sessionPending = loadingSessions ? "\u6B63\u5728\u8BFB\u53D6 Codex \u4F1A\u8BDD\uFF0C\u8BF7\u7A0D\u5019\u3002" : "";
  const [optionsError, setOptionsError] = useState4("");
  useEffect3(() => {
    let alive = true;
    const el = dialog.current;
    el.showModal();
    el.querySelector("h2").focus({ preventScroll: true });
    post("launch/options", {}).then((data) => {
      if (!alive) return;
      setOptions(data);
      if (data.flows.length) {
        choose(data.flows[0].id);
        execution(data.flows[0].mode);
      }
    }).catch((e) => {
      if (alive) setOptionsError(e.message);
    });
    return () => {
      alive = false;
      readSeq.current++;
      el.close();
    };
  }, []);
  const info = options?.projects.find((p) => p.id === selected);
  const flow3 = options?.flows.find((f) => f.id === workflow);
  const disabled = busy || reading;
  const waiting = busy ? working === "run" ? "\u6B63\u5728\u63D0\u4EA4\u9700\u6C42\u548C\u5DE5\u4F5C\u6D41\uFF0C\u8BF7\u52FF\u91CD\u590D\u64CD\u4F5C\u3002" : "\u6B63\u5728\u521B\u5EFA\u9700\u6C42\uFF0C\u8BF7\u52FF\u91CD\u590D\u64CD\u4F5C\u3002" : reading ? "\u6B63\u5728\u8BFB\u53D6 Markdown \u6587\u4EF6\uFF0C\u8BF7\u7A0D\u5019\u3002" : "";
  const required = !(options?.projects || projects).some((p) => p.id === selected) ? "\u8BF7\u9009\u62E9\u9879\u76EE\u3002" : !title.trim() ? "\u8BF7\u586B\u5199\u9700\u6C42\u6807\u9898\u3002" : sourceProblem(markdown, text4, url);
  const runProblem = optionsError ? "\u8FD0\u884C\u8BBE\u7F6E\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u65B0\u5EFA\u9700\u6C42\u3002" + optionsError : !options ? "\u6B63\u5728\u8BFB\u53D6\u8FD0\u884C\u8BBE\u7F6E\uFF0C\u8BF7\u7A0D\u5019\u3002" : !info?.cwd ? "\u8BF7\u5148\u5728\u9879\u76EE\u8BBE\u7F6E\u4E2D\u7ED1\u5B9A\u6267\u884C\u5DE5\u7A0B\u3002" : !flow3 ? "\u6CA1\u6709\u517C\u5BB9\u7684\u5DE5\u4F5C\u6D41\uFF0C\u8BF7\u5148\u5728 Flowx \u914D\u7F6E\u5DE5\u4F5C\u6D41\u3002" : manual && sessionPending ? sessionPending : manual && !threadId ? "\u8BF7\u5728\u300C\u8FD0\u884C\u8BBE\u7F6E\u300D\u4E2D\u9009\u62E9\u5DF2\u6709 Codex \u4F1A\u8BDD\uFF0C\u6216\u5207\u6362\u4E3A\u81EA\u52A8\u521B\u5EFA\u3002" : "";
  const summary2 = runProblem ? runProblem + (options || optionsError ? "\u4ECD\u53EF\u4EC5\u521B\u5EFA\u9700\u6C42\u3002" : "") : "\u521B\u5EFA\u5E76\u8FD0\u884C \xB7 " + (manual ? "\u6307\u5B9A\u4F1A\u8BDD" : "\u72EC\u7ACB\u4F1A\u8BDD") + " \xB7 " + (mode === "auto" ? "\u81EA\u52A8\u5B9E\u65BD\uFF0C\u4F1A\u76F4\u63A5\u4FEE\u6539\u5DE5\u7A0B" : "\u786E\u8BA4\u8BA1\u5212\u540E\u5199\u5165\u5DE5\u7A0B") + " \xB7 " + info.cwd;
  function action2(label2, perform, style2 = "", problem = "", lock = waiting) {
    const reason = lock || problem;
    return button(label2, () => {
      if (reason) {
        show({ label: label2, reason });
        return;
      }
      show(null);
      perform();
    }, style2, reason ? { "aria-disabled": true, title: reason } : {});
  }
  const message = notice && [waiting, required, runProblem, sessionPending].includes(notice.reason) ? notice.label + " \xB7 " + notice.reason : failure || error;
  async function read2(e) {
    const picked = e.target.files[0];
    e.target.value = "";
    if (!picked) return;
    const ticket = ++readSeq.current;
    readBusy(true);
    fail("");
    try {
      const body = new TextDecoder("utf-8", { fatal: true }).decode(await picked.arrayBuffer());
      if (ticket !== readSeq.current) return;
      setText(body);
      changeSource(true);
      setTitle((t) => t || picked.name.replace(/\.(md|markdown|txt)$/i, "").slice(0, 120));
    } catch {
      if (ticket === readSeq.current) fail("\u8BF7\u4F7F\u7528 UTF-8 \u7F16\u7801\u7684 Markdown \u6216\u7EAF\u6587\u672C\u6587\u4EF6");
    } finally {
      if (ticket === readSeq.current) readBusy(false);
    }
  }
  function send2(run) {
    const data = {
      project: selected,
      title: title.trim(),
      source: markdown ? { kind: "markdown", text: text4 } : { kind: "url", url: url.trim() },
      ...run ? { run: { id: flow3.id, revision: flow3.revision, edit: info.edit, mode, verify, threadId: manual ? threadId : null } } : {}
    };
    const signature = JSON.stringify(data);
    if (last.current?.signature !== signature) last.current = { signature, id: crypto.randomUUID() };
    fail("");
    setWorking(run ? "run" : "save");
    submit({ ...data, requestId: last.current.id });
  }
  return h6(
    "dialog",
    { ref: dialog, className: "ws-launch", "aria-label": "\u65B0\u5EFA\u9700\u6C42", onCancel: (e) => {
      e.preventDefault();
      if (!busy) close();
    } },
    h6("style", null, css2),
    h6(
      "form",
      { onSubmit: (e) => e.preventDefault(), onChangeCapture: () => {
        show(null);
        fail("");
      } },
      h6("div", { className: "ws-head ws-bar" }, h6("h2", { className: "lb-grow", tabIndex: -1 }, "\u65B0\u5EFA\u9700\u6C42"), action2("\u5173\u95ED", close, "lb-quiet", "", busy ? waiting : "")),
      h6(
        "div",
        { className: "ws-fields" },
        field("\u9879\u76EE", h6(
          "select",
          { value: selected, disabled, "aria-label": "\u9879\u76EE", onChange: (e) => {
            select(e.target.value);
            session("");
          } },
          (options?.projects || projects).map((p) => option(p.id, p.name))
        )),
        field("\u9700\u6C42\u6807\u9898", h6("input", { value: title, disabled, maxLength: 120, placeholder: "\u4F8B\u5982 \xB7 \u4F1A\u8BDD\u5217\u8868\u6539\u7248", onChange: (e) => setTitle(e.target.value) })),
        h6(
          "div",
          { className: "ws-choice" },
          row(
            h6("label", { className: "lb-grow", htmlFor: "ws-input" }, markdown ? "\u9700\u6C42\u6B63\u6587" : "\u9700\u6C42\u6587\u6863\u94FE\u63A5"),
            action2(markdown ? "\u4F7F\u7528\u94FE\u63A5" : "\u7C98\u8D34\u6B63\u6587", () => {
              fail("");
              changeSource(!markdown);
            }, "lb-quiet"),
            action2("\u5BFC\u5165 Markdown", () => file.current.click(), "lb-quiet lb-accent"),
            h6("input", { hidden: true, type: "file", ref: file, accept: ".md,.markdown,.txt", onChange: read2 })
          ),
          markdown ? h6("textarea", { id: "ws-input", value: text4, disabled, placeholder: "\u7C98\u8D34 Markdown \u6216\u7EAF\u6587\u672C\uFF0C\u4FDD\u7559 Figma \u8282\u70B9\u94FE\u63A5", onChange: (e) => setText(e.target.value) }) : h6("input", { id: "ws-input", type: "url", placeholder: "\u7C98\u8D34 Docmost \u9875\u9762\u94FE\u63A5", value: url, disabled, onChange: (e) => setUrl(e.target.value) })
        ),
        h6("p", { className: "ws-explain" }, h6("strong", null, "\u4EC5\u521B\u5EFA\u9700\u6C42"), " \u4F1A\u4FDD\u5B58\u6B63\u6587\uFF0C\u91C7\u96C6 Figma \u8BBE\u8BA1\u7A3F\u548C\u5207\u56FE\uFF0C\u4E0D\u8C03\u7528 Codex\u3002"),
        h6(BuildOption, { checked: verify, change: setVerify, disabled: disabled || !flow3, launch: true }),
        h6(
          "details",
          { className: "ws-options" },
          h6("summary", null, "\u8FD0\u884C\u8BBE\u7F6E", h6("small", null, "\u4EC5\u7528\u4E8E\u300C\u521B\u5EFA\u5E76\u8FD0\u884C\u300D")),
          h6(
            "div",
            { className: "ws-choice" },
            h6(
              "div",
              { className: "ws-pair" },
              field("Flowx \u5DE5\u4F5C\u6D41", h6("select", { value: workflow, disabled: disabled || !flow3 || options?.flows.length === 1, onChange: (e) => {
                choose(e.target.value);
                execution(options.flows.find((f) => f.id === e.target.value).mode);
              } }, flow3 ? options.flows.map((f) => option(f.id, f.title)) : option("", options ? "\u6682\u65E0\u517C\u5BB9\u5DE5\u4F5C\u6D41" : "\u6B63\u5728\u8BFB\u53D6\u2026"))),
              field("\u6267\u884C\u6A21\u5F0F", h6("select", { value: mode, disabled, onChange: (e) => execution(e.target.value) }, option("confirm", "\u5148\u786E\u8BA4\u7814\u53D1\u8BA1\u5212"), option("auto", "\u81EA\u52A8\u5B9E\u65BD")))
            ),
            h6("small", null, "\u5DE5\u4F5C\u6D41\u51B3\u5B9A\u4F9D\u6B21\u6267\u884C\u54EA\u4E9B\u8282\u70B9\u3002\u300C\u5148\u786E\u8BA4\u7814\u53D1\u8BA1\u5212\u300D\u4F1A\u5728\u5199\u5165\u4EE3\u7801\u524D\u6682\u505C\uFF0C\u7B49\u4F60\u5BA1\u6838\u3002"),
            h6(
              "div",
              { className: "ws-choice" },
              field("Codex \u4F1A\u8BDD", h6(
                "select",
                { value: manual ? "manual" : "auto", disabled, onChange: (e) => {
                  sessionMode(e.target.value === "manual");
                  session("");
                } },
                option("auto", "\u81EA\u52A8\u521B\u5EFA\u72EC\u7ACB\u4F1A\u8BDD"),
                option("manual", "\u6307\u5B9A\u5DF2\u6709\u4F1A\u8BDD")
              )),
              manual ? h6(Picker, { key: selected, value: threadId, change: session, busy: disabled, action: action2, pending: sessionPending, working: setLoadingSessions }) : h6("small", null, "\u6309\u9700\u6C42\u6807\u9898\u547D\u540D\uFF0C\u9996\u6B21\u53D1\u9001\u6D88\u606F\u540E\u53EF\u5728 Codex \u4F1A\u8BDD\u5217\u8868\u4E2D\u67E5\u770B\u3002\u540C\u4E00\u9700\u6C42\u518D\u6B21\u8FD0\u884C\u65F6\u6CBF\u7528\u72EC\u7ACB\u4F1A\u8BDD\u3002")
            )
          )
        )
      ),
      h6(
        "small",
        { className: "ws-auto" + (message ? " lb-error" : ""), role: "status", "aria-live": "polite", "aria-atomic": true },
        message || summary2
      ),
      h6(
        "div",
        { className: "ws-foot ws-bar" },
        action2(busy && working === "run" ? "\u63D0\u4EA4\u4E2D\u2026" : "\u521B\u5EFA\u5E76\u8FD0\u884C", () => send2(true), "", required || runProblem),
        action2(busy && working === "save" ? "\u521B\u5EFA\u4E2D\u2026" : "\u4EC5\u521B\u5EFA\u9700\u6C42", () => send2(false), "lb-primary", required)
      )
    )
  );
}

// client.modules/manual.js
import { createElement as h7, useState as useState5, useEffect as useEffect4, useRef as useRef5 } from "react";
function Manual({ doc, post: post2, action: action2, busy }) {
  const { project, id, revision } = doc;
  const [data, setData] = useState5(null);
  const [error, fail] = useState5("");
  const [query, search2] = useState5("");
  const [verify, setVerify] = useState5(false);
  const [notes, edit] = useState5("");
  const [threadId, choose] = useState5("");
  const [mode, setMode] = useState5("session");
  const [preview, setPreview] = useState5(null);
  const [confirm, setConfirm] = useState5(false);
  const [page, setPage] = useState5({ items: [] });
  const [loading, setLoading] = useState5(false);
  const seq = useRef5(0);
  async function sessions(cursor) {
    const ticket = ++seq.current;
    setLoading(true);
    try {
      const next = await post2("manual/sessions", { search: query.trim(), cursor });
      if (ticket === seq.current) {
        if (!cursor) choose("");
        setPage(cursor ? { ...next, items: [...page.items, ...next.items] } : next);
      }
    } catch (e) {
      if (ticket === seq.current) setPage({ items: [], warning: e.message });
    } finally {
      if (ticket === seq.current) setLoading(false);
    }
  }
  useEffect4(() => {
    let active3 = true;
    setData(null);
    fail("");
    choose("");
    setMode("session");
    setVerify(false);
    post2("manual/context", { project, id, revision }).then((result) => {
      if (active3) setData(result);
    }).catch((e) => {
      if (active3) fail(e.message);
    });
    void sessions();
    return () => {
      active3 = false;
      seq.current++;
    };
  }, [project, id, revision, doc.edit]);
  const selection = JSON.stringify([project, id, revision, threadId, mode, data?.token]);
  useEffect4(() => {
    let active3 = true;
    setPreview(null);
    if (threadId && data) post2("manual/target", { project, id, revision, threadId, mode }).then((value) => {
      if (active3) setPreview({ ...value, selection });
    }).catch((e) => {
      if (active3) setPreview({ error: e.message, selection });
    });
    return () => {
      active3 = false;
    };
  }, [selection]);
  const target = preview?.selection === selection ? preview : null;
  const hasDesign = data?.batches.some((b) => b.count);
  const disabled = busy || loading || !threadId || !target?.proof || !hasDesign || !page.items.some((t) => t.value === threadId);
  const row5 = (...c) => h7("div", { className: "lb-row lb-wrap" }, ...c);
  return h7(
    "div",
    { className: "lb-stack", style: { maxWidth: 820 } },
    h7(
      "section",
      { className: "lb-panel lb-stack", style: { minWidth: 0 } },
      h7("h3", null, "\u4EA4\u7ED9 Codex \u6267\u884C"),
      error ? h7("p", { className: "lb-error" }, error) : data ? h7("small", null, "\u9700\u6C42 r" + revision + " \xB7 " + (hasDesign ? data.batches.filter((b) => b.count).map((b) => "\u8BBE\u8BA1 v" + b.version + "\uFF08" + b.count + " \u5F20\uFF09").join("\u3001") : "\u8BF7\u5148\u91C7\u96C6\u8BBE\u8BA1\u7A3F")) : null,
      data?.batches.filter((b) => b.missing?.length).map((b) => h7(
        "small",
        { key: b.version, role: "status" },
        "\u8BBE\u8BA1 v" + b.version + " \xB7 " + b.missing.length + " \u5F20\u7F3A\u5C11 PNG\uFF08" + b.missing.join("\u3001") + "\uFF09\uFF0C\u4ECD\u6309\u56FE\u5C42\u7ED3\u6784\u5F00\u53D1\uFF0C\u4EC5\u8DF3\u8FC7\u8FD9\u4E9B\u7A3F\u4EF6\u7684\u89C6\u89C9\u6BD4\u5BF9\u3002"
      )),
      row5(
        h7("input", {
          type: "search",
          className: "lb-grow",
          placeholder: "\u6309\u4F1A\u8BDD\u6807\u9898\u641C\u7D22",
          value: query,
          maxLength: 512,
          onChange: (e) => search2(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) void sessions();
          }
        }),
        button(loading ? "\u8BFB\u53D6\u4E2D\u2026" : query ? "\u641C\u7D22" : "\u5237\u65B0\u4F1A\u8BDD", () => sessions(), "", { disabled: busy || loading })
      ),
      h7(
        "select",
        { "aria-label": "Codex \u684C\u9762\u4F1A\u8BDD", value: threadId, disabled: busy || loading, onChange: (e) => {
          choose(e.target.value);
          setMode("session");
        } },
        h7("option", { value: "" }, "\u9009\u62E9 Codex \u684C\u9762\u4F1A\u8BDD"),
        page.items.map((t) => h7("option", { key: t.value, value: t.value }, t.label + " \xB7 " + t.description))
      ),
      page.next && button("\u52A0\u8F7D\u66F4\u591A", () => sessions(page.next), "lb-quiet", { disabled: busy || loading }),
      page.warning && h7("small", null, page.warning),
      h7("label", null, "\u6267\u884C\u5DE5\u7A0B", h7(
        "select",
        {
          "aria-label": "\u6267\u884C\u5DE5\u7A0B",
          value: mode,
          disabled: busy || loading,
          style: { display: "block", width: "100%", marginTop: 6 },
          onChange: (e) => setMode(e.target.value)
        },
        h7("option", { value: "session" }, "\u6240\u9009 Codex \u4F1A\u8BDD\u7684\u5DE5\u7A0B"),
        h7("option", { value: "bound", disabled: !data?.project }, data?.project ? "workshop \u7ED1\u5B9A\u7684\u5DE5\u7A0B" : "workshop \u7ED1\u5B9A\u7684\u5DE5\u7A0B\uFF08\u672A\u7ED1\u5B9A\uFF09")
      )),
      h7(
        "div",
        {
          role: "status",
          className: "ws-execution-path" + (target?.error ? " lb-error" : ""),
          style: { height: 68, overflow: "auto", overflowWrap: "anywhere", lineHeight: "21px", fontSize: 13 }
        },
        !threadId ? "\u5148\u9009\u62E9 Codex \u4F1A\u8BDD\uFF0C\u6838\u5BF9\u6267\u884C\u8DEF\u5F84\u540E\u518D\u53D1\u9001\u3002" : target?.error || (!target ? "\u6B63\u5728\u6838\u5BF9\u6267\u884C\u5DE5\u7A0B\u2026" : h7(
          "div",
          null,
          h7("strong", null, "\u5C06\u4FEE\u6539 "),
          target.cwd,
          h7("div", null, [target.platform, target.assets ? "\u8D44\u6E90\u76EE\u5F55 " + target.assets : "\u672A\u5B9A\u4F4D\u8D44\u6E90\u76EE\u5F55\uFF0C\u9700\u8981\u5207\u56FE\u65F6\u7531 Codex \u67E5\u627E\u6216\u9009\u62E9\u66FF\u4EE3\u65B9\u6848"].filter(Boolean).join(" \xB7 "))
        ))
      ),
      h7("label", null, "\u8865\u5145\u8BF4\u660E", h7("textarea", {
        rows: 5,
        style: { width: "100%", display: "block", marginTop: 6 },
        value: notes,
        maxLength: 3e3,
        disabled: busy,
        placeholder: "\u8BF4\u660E\u672C\u6B21\u8981\u6539\u7684\u5185\u5BB9\u3001\u8303\u56F4\u6216\u9A8C\u6536\u6761\u4EF6",
        onChange: (e) => edit(e.target.value)
      })),
      h7(BuildOption, { checked: verify, change: setVerify, disabled: busy }),
      h7("small", null, "\u5C06\u53D1\u9001\u9700\u6C42\u3001\u8BBE\u8BA1\u8D44\u6599\u548C\u5DF2\u6709\u6210\u679C\uFF0C\u7F3A\u5C11\u6216\u8FC7\u671F\u7684 UI Spec \u4F1A\u5148\u91CD\u65B0\u751F\u6210\u3002\u684C\u9762\u7AEF\u5360\u7528\u65F6\u53EF\u80FD\u4F7F\u7528\u4F1A\u8BDD\u5206\u652F\u3002"),
      row5(button("\u53D1\u9001\u7ED9 Codex \u6267\u884C", () => action2("execute", { token: data.token, threadId, mode, proof: target.proof, notes, verify }), "lb-primary", { disabled }))
    ),
    h7(
      "section",
      { className: "lb-panel lb-stack" },
      h7("h3", null, "\u5F52\u6863\u4EFB\u52A1"),
      h7("small", null, "\u5F52\u6863\u540E\u9501\u5B9A\u9700\u6C42\u4E0E\u8BBE\u8BA1\u7248\u672C\uFF0C\u4ECE\u9700\u6C42\u5E93\u79FB\u9664\u3002\u53EF\u5728\u300C\u5DF2\u5F52\u6863\u300D\u4E2D\u53EA\u8BFB\u67E5\u770B\u3002"),
      confirm ? row5(button("\u53D6\u6D88", () => setConfirm(false)), button("\u786E\u8BA4\u5F52\u6863", () => action2("archive", { token: data.token }), "", { disabled: busy || !data })) : row5(button("\u5F52\u6863\u6B64\u4EFB\u52A1", () => setConfirm(true), "", { disabled: busy || !data }))
    )
  );
}

// client.modules/run-monitor.js
import { createElement as h8, useState as useState6, useEffect as useEffect5, useRef as useRef6 } from "react";
var labels2 = {
  failed: "\u5931\u8D25",
  completed: "\u5B8C\u6210",
  running: "\u6267\u884C\u4E2D",
  waiting: "\u7B49\u5F85\u4E2D",
  retry_wait: "\u7B49\u5F85\u91CD\u8BD5",
  interrupted: "\u5DF2\u4E2D\u65AD",
  pending: "\u672A\u6267\u884C",
  cancelled: "\u5DF2\u53D6\u6D88",
  stopped: "\u5DF2\u505C\u6B62",
  handled: "\u5F02\u5E38\u5DF2\u5904\u7406"
};
var active = (status) => ["running", "waiting", "retry_wait", "interrupted"].includes(status);
var duration = (ms) => ms < 1e3 ? ms + " ms" : ms < 6e4 ? (ms / 1e3).toFixed(1) + " \u79D2" : Math.floor(ms / 6e4) + " \u5206 " + Math.floor(ms % 6e4 / 1e3) + " \u79D2";
var time = (v) => new Date(v).toLocaleString("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
var button2 = (text4, onClick, disabled = false) => h8("button", { type: "button", onClick, disabled }, text4);
var badge = (state) => h8("span", { className: "rm-state", "data-state": state }, labels2[state] || state);
var css3 = `
.rm-panel,.rm-toast{--rm-line:var(--fx-border,light-dark(#d8dfe3,#39414a));--rm-soft:light-dark(#eff9f7,#193432);--rm-tint:light-dark(#047361,#78dcc7);--rm-bad:light-dark(#a13821,#ffae97);--rm-muted:light-dark(#5b6876,#afb9c5);background:var(--fx-card,light-dark(white,#1c2026));color:var(--fx-ink,light-dark(#172333,#eff4f7));border:1px solid var(--rm-line);font:14px/1.55 system-ui,sans-serif;border-radius:16px;box-shadow:0 20px 60px #0003;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.rm-panel{width:min(1040px,96vw);height:min(770px,92dvh);max-width:96vw;max-height:94dvh;padding:0;overflow:hidden;box-sizing:border-box}
.rm-panel[open]{display:flex;flex-direction:column}.rm-panel::backdrop{background:#060d185e}
.rm-panel *,.rm-toast *{box-sizing:border-box}
.rm-panel .rm-bar,.rm-toast .rm-bar{display:flex;gap:9px;align-items:center;flex-wrap:wrap}
.rm-panel .rm-head{padding:14px 18px;border-bottom:1px solid var(--rm-line)}
.rm-panel .rm-main{display:grid;grid-template-columns:minmax(255px,33%) minmax(0,1fr);grid-template-rows:minmax(0,1fr);flex:1;min-height:0}
.rm-panel .rm-left{min-height:0;display:flex;flex-direction:column;border-right:1px solid var(--rm-line)}
.rm-panel .rm-scroll{overflow:auto;min-height:0;overscroll-behavior:contain;scrollbar-gutter:stable;flex:1;padding:10px}
.rm-panel .rm-detail{padding:18px 22px}
.rm-panel .rm-cell{padding:12px 0;border-bottom:1px solid var(--rm-line)}
.rm-panel .rm-fill,.rm-toast .rm-fill{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rm-panel .rm-muted,.rm-toast .rm-muted{color:var(--rm-muted);font-size:12px}
.rm-panel .rm-state{font-size:12px;color:var(--rm-muted)}
.rm-panel [data-state=completed],.rm-panel [data-state=running]{color:var(--rm-tint)}
.rm-panel [data-state=failed],.rm-panel [data-state=interrupted],.rm-panel .rm-error,.rm-toast strong{color:var(--rm-bad)}
.rm-panel button,.rm-panel input,.rm-panel select,.rm-toast button{white-space:nowrap;border:1px solid var(--rm-line);border-radius:8px;padding:6px 10px;background:transparent;color:inherit;font:inherit;cursor:pointer}
.rm-panel button:hover,.rm-toast button:hover,.rm-panel .rm-run[aria-pressed=true]{border-color:var(--rm-tint);color:var(--rm-tint);background:var(--rm-soft)}
.rm-panel button:disabled{opacity:.5;cursor:default}
.rm-panel .rm-run{display:block;width:100%;text-align:left;border-color:transparent;margin:0 0 5px;height:90px;overflow-anchor:none}
.rm-panel .rm-run>span{display:flex;gap:8px;align-items:center}
.rm-panel .rm-box{border-radius:10px;padding:12px 14px;background:var(--rm-soft);margin:14px 0}
.rm-panel .rm-problem{background:color-mix(in srgb,var(--rm-bad) 9%,transparent)}
.rm-panel .rm-pages{padding:10px;justify-content:space-between;border-top:1px solid var(--rm-line)}
.rm-panel .rm-box .rm-bar{margin-top:8px}
.rm-panel .rm-detail summary{cursor:pointer}
.rm-toast{position:fixed;left:18px;bottom:18px;width:min(380px,90vw);z-index:43;padding:14px;box-sizing:border-box}
@media(max-width:720px){.rm-panel .rm-main{grid-template-columns:minmax(0,1fr);grid-template-rows:32% minmax(0,1fr)}.rm-panel .rm-left{border-bottom:1px solid var(--rm-line);border-right:0}.rm-panel .rm-head,.rm-panel .rm-detail,.rm-panel .rm-pages{padding:8px 10px}.rm-panel .rm-subtitle{display:none}}
`;
function Reuse({ run }) {
  const [busy, setBusy] = useState6(false);
  const [error, fail] = useState6("");
  const [copy, setCopy] = useState6(null);
  const c = run.capture;
  if (!c) return null;
  if (c.error) return h8("div", { className: "rm-box" }, "\u6682\u4E0D\u53EF\u590D\u7528 \xB7 " + c.error);
  async function create(development) {
    if (!window.confirm("\u4E3A\u300C" + c.name + "\u300Dr" + c.revision + " \u65B0\u5EFA\u624B\u52A8\u753B\u5E03\uFF1F" + (c.session ? "\u6CBF\u7528\u8BE5\u6B21 Codex \u4F1A\u8BDD\uFF08\u5C3E\u53F7 " + c.session + "\uFF09\u3002" : "\u4F7F\u7528\u7ED1\u5B9A\u7684 Flowx Agent\u3002") + (development ? "\u6267\u884C\u7814\u53D1\u4EFB\u52A1\u65F6\u9700\u8981\u786E\u8BA4\u8BA1\u5212\u3002" : "\u4EC5\u751F\u6210 UI Spec\u3002") + "\u521B\u5EFA\u540E\u4E0D\u4F1A\u542F\u52A8\u3002")) return;
    setBusy(true);
    fail("");
    try {
      setCopy(await post("monitor/reuse", { runId: run.runId, revision: run.revision, development }));
    } catch (e) {
      fail(e.message);
    } finally {
      setBusy(false);
    }
  }
  return h8(
    "div",
    { className: "rm-box" },
    h8("strong", null, "\u5386\u53F2\u91C7\u96C6 \xB7 " + c.designs + " \u5F20\u8BBE\u8BA1\u7A3F \xB7 " + c.originals + " \u5F20\u539F\u56FE"),
    h8("div", null, c.name + " \xB7 r" + c.revision + (c.session ? " \xB7 Codex \u2026" + c.session : " \xB7 Flowx Agent")),
    c.reviews.map((msg, i) => h8("div", { key: i, className: "rm-muted" }, msg)),
    c.available && h8(
      "div",
      null,
      h8("div", { className: "rm-muted" }, "\u8DF3\u8FC7\u9700\u6C42\u5BFC\u5165\u548C Figma \u91C7\u96C6\uFF0C\u53E6\u5EFA\u624B\u52A8\u753B\u5E03\u3002\u539F\u753B\u5E03\u4FDD\u6301\u4E0D\u53D8\u3002"),
      h8(
        "div",
        { className: "rm-bar" },
        button2("\u590D\u7528\u5E76\u65B0\u5EFA\u89C4\u683C\u753B\u5E03", () => create(false), busy),
        c.session && button2("\u590D\u7528\u5E76\u65B0\u5EFA\u7814\u53D1\u753B\u5E03", () => create(true), busy)
      ),
      copy && h8("div", { role: "status" }, "\u8BF7\u5728 Flowx \u5DE5\u4F5C\u6D41\u5217\u8868\u6253\u5F00\u300C" + copy.title + "\u300D\u3002\u753B\u5E03\u672A\u542F\u52A8\u3002"),
      error && h8("div", { role: "alert", className: "rm-error" }, error)
    )
  );
}
function Recovery({ run, jump }) {
  const [verify, setVerify] = useState6(false);
  const [picker, pick] = useState6(false);
  const [busy, working] = useState6(false);
  const [query, search2] = useState6("");
  const [choices, list2] = useState6([]);
  const [cursor, more] = useState6("");
  const [session, choose] = useState6("");
  const [error, fail] = useState6("");
  const mounted = useRef6(true);
  useEffect5(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const plan = run.recovery;
  async function load(after = "") {
    working(true);
    fail("");
    pick(true);
    try {
      const res = await fetch("/api/apps/workshop/options", {
        method: "POST",
        headers: { "content-type": "application/json", "x-flowx-apps": "1" },
        body: JSON.stringify({ field: "threadId", search: query, cursor: after }),
        signal: AbortSignal.timeout(3e4)
      });
      const data = await res.json();
      if (!res.ok) throw Error(data.error?.message || "\u672A\u80FD\u52A0\u8F7D\u4F1A\u8BDD");
      list2((old) => after ? [...old, ...data.items] : data.items);
      more(data.nextCursor || "");
      if (!after) choose("");
      if (!data.items.length) fail(data.warning || "\u6CA1\u6709\u5339\u914D\u7684\u4F1A\u8BDD\u3002");
    } catch (e) {
      fail(e.message);
    } finally {
      working(false);
    }
  }
  async function resume(threadId) {
    working(true);
    fail("");
    const body = { runId: run.runId, token: plan.token, ...plan.chooseVerify ? { verify } : {}, ...threadId ? { threadId } : {} };
    try {
      const info = await post("monitor/continue", body);
      const cp = info.preview;
      const question = [
        "\u4ECE\u300C" + plan.step + "\u300D\u7EE7\u7EED\uFF1F" + (run.status === "interrupted" ? "\u5C06\u7EE7\u7EED\u539F\u8FD0\u884C\u3002" : "\u5C06\u521B\u5EFA\u4E00\u6B21\u5173\u8054\u8FD0\u884C\u3002"),
        info.projectName,
        info.projectPath,
        plan.reuse.length ? "\u590D\u7528\u5DF2\u5B8C\u6210\u7684" + plan.reuse.join("\u3001") : "",
        info.thread ? "Codex \u4F1A\u8BDD \u2026" + info.thread + " \u5C06\u63A5\u6536\u7814\u53D1\u8D44\u6599\u3002\u82E5\u5DF2\u88AB\u5360\u7528\uFF0C\u5C06\u5C1D\u8BD5\u5728\u72EC\u7ACB\u5206\u652F\u4E2D\u7EE7\u7EED\u3002" : "",
        cp ? "\u7814\u53D1\u65AD\u70B9\u5DF2\u6838\u5BF9 " + cp.saved + "/" + cp.total + " \u9879\u3002" : "",
        cp?.pending ? "\u5F85\u6838\u5B9E\u7684\u64CD\u4F5C\u53EF\u80FD\u518D\u6B21\u6267\u884C \xB7 " + cp.pending : "",
        cp?.changed?.length ? "\u8BF7\u6838\u5BF9\u5DF2\u4FEE\u6539\u7684\u6587\u4EF6\n" + cp.changed.join("\n") : "",
        info.auto ? "\u81EA\u52A8\u5B9E\u65BD\u5DF2\u5F00\u542F\uFF0C\u540E\u7EED\u53EF\u80FD\u76F4\u63A5\u5199\u5165\u5DE5\u7A0B\u3002" : "",
        plan.chooseVerify ? verify ? "\u5C06\u6784\u5EFA\u5DE5\u7A0B\u5E76\u8FD0\u884C\u6D4B\u8BD5\u3002" : "\u4EC5\u9759\u6001\u6821\u9A8C\uFF0C\u4FDD\u7559\u8F7B\u91CF\u811A\u672C\u9A8C\u8BC1\u3002" : ""
      ].filter(Boolean).join("\n");
      if (!mounted.current || !window.confirm(question)) return;
      const next = await post("monitor/continue", { ...body, proof: info.proof });
      if (mounted.current) jump(next.runId);
    } catch (e) {
      fail(e.message);
    } finally {
      working(false);
    }
  }
  return h8(
    "div",
    null,
    (run.parent || run.child) && h8(
      "div",
      { className: "rm-bar" },
      run.parent && button2("\u67E5\u770B\u6765\u6E90\u8FD0\u884C", () => jump(run.parent)),
      run.child && button2("\u67E5\u770B\u63A5\u7EED\u8FD0\u884C", () => jump(run.child))
    ),
    run.session && h8("div", { className: "rm-muted" }, "\u63A5\u7EED\u4F1A\u8BDD \u2026" + run.session),
    run.recoveryError && h8("div", { className: "rm-muted" }, run.recoveryError),
    plan && h8(
      "div",
      { className: "rm-box" },
      h8("strong", null, "\u7EE7\u7EED\u6267\u884C \xB7 " + plan.step),
      h8("div", { className: "rm-muted" }, (plan.reuse.length ? "\u590D\u7528 " + plan.reuse.join("\u3001") + "\u3002" : "") + (plan.session ? "\u4F1A\u8BDD \u2026" + plan.session + "\uFF0C\u5360\u7528\u65F6\u81EA\u52A8\u521B\u5EFA\u5206\u652F\u3002" : "") + (plan.auto ? "\u540E\u7EED\u81EA\u52A8\u5B9E\u65BD\u3002" : "")),
      plan.chooseVerify && h8(BuildOption, { checked: verify, change: setVerify, disabled: busy }),
      h8(
        "div",
        { className: "rm-bar" },
        button2(run.status === "interrupted" ? "\u4ECE\u65AD\u70B9\u7EE7\u7EED" : "\u4ECE\u5931\u8D25\u8282\u70B9\u7EE7\u7EED", () => resume(), busy),
        plan.canSwitch && button2(picker ? "\u6536\u8D77\u4F1A\u8BDD" : "\u4FEE\u6539\u4F1A\u8BDD\u540E\u7EE7\u7EED", () => picker ? pick(false) : load(), busy)
      ),
      picker && h8(
        "div",
        null,
        h8(
          "div",
          { className: "rm-bar" },
          h8("input", {
            type: "search",
            className: "rm-fill",
            "aria-label": "\u641C\u7D22\u684C\u9762\u4F1A\u8BDD",
            value: query,
            disabled: busy,
            placeholder: "\u6309\u4F1A\u8BDD\u6807\u9898\u641C\u7D22",
            onChange: (e) => {
              search2(e.target.value);
              choose("");
              list2([]);
              more("");
            },
            onKeyDown: (e) => {
              if (e.key === "Enter" && !busy) void load();
            }
          }),
          button2("\u641C\u7D22", () => load(), busy)
        ),
        h8(
          "div",
          { className: "rm-bar" },
          h8(
            "select",
            { className: "rm-fill", "aria-label": "\u9009\u62E9 Codex \u4F1A\u8BDD", value: session, disabled: busy, onChange: (e) => choose(e.target.value) },
            h8("option", { value: "" }, "\u8BF7\u9009\u62E9\u684C\u9762\u4F1A\u8BDD"),
            choices.map((t) => h8("option", { key: t.value, value: t.value }, t.label + " \xB7 \u2026" + t.value.slice(-8)))
          ),
          cursor && button2("\u66F4\u591A", () => load(cursor), busy)
        ),
        h8("div", { className: "rm-muted" }, choices.find((t) => t.value === session)?.description || "\u4EC5\u4FEE\u6539\u672C\u6B21\u63A5\u7EED\u4F7F\u7528\u7684\u4F1A\u8BDD\uFF0C\u4FDD\u7559\u753B\u5E03\u914D\u7F6E\u3002"),
        button2("\u4F7F\u7528\u6240\u9009\u4F1A\u8BDD\u7EE7\u7EED", () => resume(session), busy || !session)
      ),
      busy && h8("div", { role: "status" }, "\u6B63\u5728\u6838\u5BF9\uFF0C\u8BF7\u7A0D\u5019\u2026"),
      error && h8("div", { role: "alert", className: "rm-error" }, error)
    )
  );
}
function Detail({ run, jump }) {
  return h8(
    "div",
    null,
    h8("div", { className: "rm-bar" }, h8("strong", { className: "rm-fill", title: run.title }, run.title), badge(run.status), duration(run.duration)),
    h8("div", { className: "rm-muted" }, "\u8FD0\u884C " + run.runId),
    run.codex && h8("div", { className: "rm-muted", style: { userSelect: "text" } }, "Codex \xB7 " + run.codex.title + (run.codex.branch ? " \xB7 \u5206\u652F" : "") + " \xB7 " + run.codex.threadId),
    h8("div", { className: "rm-muted" }, "\u753B\u5E03 " + run.definitionId + " \xB7 \u8FD0\u884C\u7248\u672C " + run.revision.slice(0, 10)),
    run.current && h8("div", { className: "rm-box" }, run.current),
    (run.message || run.hint) && h8(
      "div",
      { className: "rm-box rm-problem" },
      h8("strong", { className: "rm-error" }, (labels2[run.status] || run.status) + (run.focus ? " \xB7 " + run.focus + "\uFF08" + run.focusId + "\uFF09" : "")),
      h8("div", null, run.message),
      h8("div", null, run.hint)
    ),
    h8(Recovery, { key: run.recovery?.token || run.runId, run, jump }),
    h8("div", { className: "rm-cell" }, h8("strong", null, "\u8282\u70B9\u8BB0\u5F55 \xB7 \u5DF2\u5B8C\u6210 " + run.completed + " \u6B65")),
    run.steps.map((s) => h8(
      "div",
      { key: s.key, className: "rm-cell" },
      h8(
        "div",
        { className: "rm-bar" },
        badge(s.state),
        h8("b", { className: "rm-fill", title: s.title }, s.title),
        h8("span", { className: "rm-muted" }, s.id),
        s.attempt > 1 && h8("span", { className: "rm-muted" }, "\u7B2C " + s.attempt + " \u6B21"),
        s.start && h8("span", null, duration(s.duration))
      ),
      s.note && h8("div", { className: "rm-muted" }, s.note),
      s.message && h8("div", { className: "rm-error" }, s.message),
      s.hint && s.id !== run.focusId && h8("div", null, s.hint),
      s.raw && h8("details", null, h8("summary", null, "\u6280\u672F\u4FE1\u606F"), h8("code", null, s.raw))
    )),
    h8(Reuse, { run })
  );
}
function RunMonitor({ close, initial = "" }) {
  const dialog = useRef6(null);
  const [filter, setFilter] = useState6("all");
  const [page, setPage] = useState6(0);
  const [selected, select] = useState6(initial);
  const [refresh, reload] = useState6(0);
  const [list2, setList] = useState6(null);
  const [detail, setDetail] = useState6(null);
  const [error, fail] = useState6("");
  const id = selected || list2?.runs[0]?.runId;
  useEffect5(() => {
    dialog.current.showModal();
  }, []);
  useEffect5(() => {
    let live = true, timer;
    async function update() {
      try {
        const data = await api("monitor/list", { page, filter });
        if (!live) return;
        if (!data.runs.length && page > 0) {
          setPage(page - 1);
          return;
        }
        setList(data);
        fail("");
      } catch (e) {
        if (live) fail(e.message);
      }
      if (live) timer = setTimeout(update, 3e3);
    }
    void update();
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [page, filter, refresh]);
  useEffect5(() => {
    if (!id) return;
    let live = true, timer;
    async function update() {
      try {
        const data = await api("monitor/detail", { runId: id });
        if (!live) return;
        setDetail(data);
        if (!active(data.status)) return;
      } catch (e) {
        if (live) setDetail((old) => ({ ...old?.runId === id ? old : {}, runId: id, error: e.message }));
      }
      if (live) timer = setTimeout(update, 1500);
    }
    void update();
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [id, refresh]);
  function change(n, f) {
    setPage(n);
    setFilter(f);
    setList(null);
    select("");
    setDetail(null);
  }
  function jump(next) {
    setPage(0);
    setFilter("all");
    select(next);
    setDetail(null);
    reload((n) => n + 1);
  }
  const pages = Math.ceil((list2?.total || 0) / 15);
  return h8(
    "dialog",
    { ref: dialog, className: "rm-panel", "aria-label": "\u5DE5\u4F5C\u6D41\u8FD0\u884C\u76D1\u63A7", onCancel: close },
    h8("style", null, css3),
    h8(
      "div",
      { className: "rm-head rm-bar" },
      h8("b", null, "\u8FD0\u884C\u76D1\u63A7"),
      h8("span", { className: "rm-fill rm-muted rm-subtitle" }, "\u542B workshop \u8282\u70B9\u7684\u753B\u5E03 \xB7 \u81EA\u52A8\u5237\u65B0"),
      h8(
        "select",
        { "aria-label": "\u8FD0\u884C\u72B6\u6001", value: filter, onChange: (e) => change(0, e.target.value) },
        [["all", "\u5168\u90E8\u8FD0\u884C"], ["active", "\u8FDB\u884C\u4E2D"], ["failed", "\u4EC5\u5931\u8D25"]].map(([value, text4]) => h8("option", { key: value, value }, text4))
      ),
      button2("\u5237\u65B0", () => reload((n) => n + 1)),
      button2("\u5173\u95ED", close)
    ),
    error && h8("div", { role: "alert", className: "rm-error" }, error),
    h8(
      "div",
      { className: "rm-main" },
      h8(
        "div",
        { className: "rm-left" },
        h8(
          "div",
          { className: "rm-scroll", key: filter + page },
          list2?.runs.map((r) => h8(
            "button",
            { key: r.runId, type: "button", className: "rm-run", "aria-pressed": r.runId === id, onClick: () => select(r.runId) },
            h8("span", null, h8("b", { className: "rm-fill", title: r.title }, r.title), badge(r.status)),
            h8("span", { className: "rm-fill" }, r.focus || "\u7B49\u5F85\u6B65\u9AA4"),
            h8("span", { className: "rm-muted" }, time(r.created), " \xB7 ", duration(r.duration))
          )),
          !list2?.runs.length && h8("div", null, error || (list2 ? "\u6682\u65E0\u5339\u914D\u7684\u8FD0\u884C" : "\u6B63\u5728\u52A0\u8F7D\u2026"))
        ),
        h8(
          "div",
          { className: "rm-pages rm-bar" },
          button2("\u4E0A\u4E00\u9875", () => change(page - 1, filter), !page),
          page + 1 + " / " + Math.max(1, pages),
          button2("\u4E0B\u4E00\u9875", () => change(page + 1, filter), page + 1 >= pages)
        )
      ),
      h8(
        "div",
        { className: "rm-scroll rm-detail", key: id },
        detail?.runId === id && detail?.error && h8("div", { role: "alert" }, detail.error),
        id && detail?.runId === id && detail.steps ? h8(Detail, { run: detail, jump }) : h8("div", null, id ? "\u6B63\u5728\u8BFB\u53D6\u8282\u70B9\u8BB0\u5F55\u2026" : "\u9009\u62E9\u8FD0\u884C\u67E5\u770B\u8282\u70B9")
      )
    )
  );
}
function FailureNotice({ item, open, hide }) {
  return h8(
    "div",
    { className: "rm-toast", role: "alert" },
    h8("style", null, css3),
    h8("div", { className: "rm-bar" }, h8("strong", { className: "rm-fill" }, "\u5931\u8D25 \xB7 " + (item.focus || item.title)), button2("\u5173\u95ED", hide)),
    h8("div", null, item.message),
    h8("div", { className: "rm-muted" }, item.hint),
    button2("\u67E5\u770B\u8282\u70B9\u8BB0\u5F55", open)
  );
}

// client.modules/ai-activity.js
import { createElement as h9, useState as useState7, useEffect as useEffect6 } from "react";
import { createRoot } from "react-dom/client";
var states = {
  running: "\u6267\u884C\u4E2D",
  confirm: "\u5F85\u786E\u8BA4",
  complete: "\u5DF2\u5B8C\u6210",
  completed: "\u5DF2\u5B8C\u6210",
  needs_review: "\u5F85\u9A8C\u6536",
  partial: "\u90E8\u5206\u5B8C\u6210",
  accepted: "\u5DF2\u4EBA\u5DE5\u9A8C\u6536",
  blocked: "\u53D7\u963B",
  failed: "\u5931\u8D25",
  cancelled: "\u5DF2\u505C\u6B62",
  interrupted: "\u5DF2\u4E2D\u65AD"
};
var kind = (job) => job.kind === "spec" ? "\u751F\u6210 UI Spec" : "\u6267\u884C\u7814\u53D1\u4EFB\u52A1";
var time2 = (ms) => {
  const s = Math.floor(Math.max(0, ms) / 1e3);
  return (s >= 60 ? Math.floor(s / 60) + " \u5206 " : "") + s % 60 + " \u79D2";
};
var active2 = (job) => ["running", "confirm"].includes(job.state);
var tone = (job) => ["running", "complete", "completed", "accepted"].includes(job.state) ? "var(--ai-green)" : "var(--ai-warn)";
var action = (text4, onClick, disabled) => h9("button", { type: "button", onClick, disabled }, text4);
function activityLabel(job, now, offline) {
  if (offline) return "\u8FDB\u5EA6\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8FDE";
  if (!active2(job)) return job.message || states[job.state];
  if (job.correcting) return "\u6B63\u5728\u8865\u6B63 AI \u56DE\u6267 \xB7 " + job.correcting + " \xB7 \u53EA\u8BFB";
  if (job.pauseRequested) return "\u5DF2\u8BF7\u6C42\u6682\u505C\uFF0C\u7B49\u5F85\u672C\u8F6E\u7ED3\u675F\u540E\u4FDD\u5B58\u65AD\u70B9";
  if (job.state === "confirm") return "\u8BF7\u6838\u5BF9\u4E0B\u65B9\u8BA1\u5212\u540E\u786E\u8BA4\u5B9E\u65BD";
  if (job.workers?.length) return "\u5B50\u4EE3\u7406 " + job.workers.length + " \u4E2A \xB7 " + job.workers.filter((w) => ["\u7B49\u5F85\u5408\u5165", "\u5DF2\u8FD4\u56DE", "\u5408\u5165\u5DE5\u7A0B"].includes(w.state)).length + " \u4E2A\u5DF2\u8FD4\u56DE";
  if (!job.ai) return "\u672C\u5730\u5904\u7406 \xB7 " + job.phase;
  const gap = now - (job.lastEvent || job.requestAt);
  if (!job.threadId) return "\u7B49\u5F85 Flowx Agent \u56DE\u590D \xB7 \u65E0\u5B9E\u65F6\u4E8B\u4EF6";
  if (gap > 45e3) return time2(gap) + "\u6CA1\u6709\u65B0\u4E8B\u4EF6 \xB7 \u7B49\u5F85 Codex";
  return job.ai + (job.lastEvent ? " \xB7 " + time2(gap) + "\u524D" : "");
}
var css4 = ".ws-ai{--ai-green:var(--accent,#77e1c7);--ai-muted:var(--muted,#b4c1ca);--ai-warn:light-dark(#ac4a1d,#ffbe94);font:13px/1.55 system-ui,sans-serif;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;overflow-anchor:none}.ws-ai *{box-sizing:border-box}.ws-ai .ai-row{display:flex;align-items:center;gap:9px;min-width:0}.ws-ai .ai-fill{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.ws-ai .ai-detail{max-height:235px;overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable;padding:6px 0}.ws-ai .ai-detail>div{padding:4px 0;border-bottom:1px solid #85989c30}.ws-ai button{background:transparent;color:inherit;border:1px solid #8ba5b04d;cursor:pointer;border-radius:7px;padding:4px 9px;font:inherit;white-space:nowrap}.ws-ai button:disabled{opacity:.5}.ws-ai button:hover{color:var(--ai-green)}.ws-ai summary{cursor:pointer;color:var(--ai-green)}.ws-ai .ai-muted{color:var(--ai-muted);font-size:12px}.ws-ai progress{display:block;width:100%;accent-color:var(--ai-green);height:6px;margin:9px 0 5px}.ws-ai-float{color-scheme:dark;position:fixed;right:18px;top:66px;width:min(375px,calc(100vw - 36px));max-height:calc(100dvh - 86px);overflow:auto;overscroll-behavior:contain;z-index:41;background:#182127;color:#eef4f5;border:1px solid #37534f;box-shadow:0 10px 34px #0004;border-radius:14px;padding:14px 16px}.ws-ai .ai-badge{display:inline-block;padding:2px 7px;border:1px solid currentColor;border-radius:6px;white-space:nowrap;font-size:12px}.ws-ai .ai-metrics{display:flex;flex-wrap:wrap;gap:4px 12px;margin:6px 0;color:var(--ai-muted);font-size:12px}.ws-ai .ai-entry{border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:14px}.ws-ai .ai-report{max-height:360px;overflow:auto;white-space:pre-wrap;font:12px/1.6 monospace;overscroll-behavior:contain}";
function Patch({ taskId, diff, index: index2 }) {
  const [text4, show] = useState7("");
  const [busy, setBusy] = useState7(false);
  const [error, fail] = useState7("");
  async function load() {
    if (text4) return show("");
    fail("");
    setBusy(true);
    try {
      show((await post("ai/diff", { taskId, index: index2, hash: diff.blob })).text);
    } catch (e) {
      fail(e.message);
    } finally {
      setBusy(false);
    }
  }
  return h9(
    "div",
    null,
    h9(
      "div",
      { className: "ai-row" },
      h9("span", { className: "ai-fill", title: diff.file }, diff.file),
      action(text4 ? "\u6536\u8D77\u5DEE\u5F02" : busy ? "\u8BFB\u53D6\u4E2D" : "\u67E5\u770B\u5DEE\u5F02", load, busy)
    ),
    h9("div", { className: "ai-muted" }, diff.items.join("\u3001") + " \xB7 " + (diff.round ? "\u4FEE\u590D " + diff.round : "\u5B9E\u65BD") + " \xB7 " + diff.kind),
    error && h9("div", { role: "alert" }, error),
    text4 && h9("pre", { className: "ai-report", tabIndex: 0 }, text4.length > 12e4 ? text4 : text4.split("\n").map((line, i) => h9("span", { key: i, style: { color: line.startsWith("+") ? "var(--ai-green)" : line.startsWith("-") ? "var(--ai-warn)" : void 0 } }, line + "\n")))
  );
}
function itemProgress(job, id, now) {
  const work = job.work?.find((w) => w.id === id);
  const current = active2(job) && (job.currentItem === id || job.workers?.some((w) => w.id === id));
  const label2 = current ? "\u6267\u884C\u4E2D" : { done: "\u5DF2\u5B9E\u65BD", existing: "\u5DF2\u6709\u5B9E\u73B0", blocked: "\u53D7\u963B", checked: "\u5DF2\u6838\u5BF9", pending: "\u5F85\u5B9E\u65BD" }[work?.status] || "\u5F85\u5B9E\u65BD";
  const start = current ? job.currentStarted || work?.started : work?.started;
  return label2 + (start ? " \xB7 " + time2((current ? now : work?.finished || job.ended || now) - start) : "");
}
function Detail2({ job, report, now }) {
  const steps = job.steps || [];
  const validation = report?.rounds?.at(-1)?.review;
  return h9(
    "div",
    null,
    h9(
      "div",
      { className: "ai-muted" },
      "\u8FD0\u884C " + job.runId,
      job.threadId && h9("div", null, "\u4F1A\u8BDD " + job.threadId),
      job.cwd && h9("div", null, "\u5DE5\u7A0B " + job.cwd),
      job.skills?.length > 0 && h9("div", null, "\u6280\u80FD " + job.skills.map((x) => x.name + (x.file ? "" : "\uFF08\u672A\u5B89\u88C5\uFF09")).join(" \xB7 "))
    ),
    steps.length > 0 && h9(
      "details",
      null,
      h9("summary", null, "\u9636\u6BB5\u8017\u65F6 \xB7 " + steps.length),
      h9("div", { className: "ai-detail" }, steps.map((step, i) => h9(
        "div",
        { key: i, className: "ai-row" },
        h9("span", { className: "ai-fill", title: step.phase }, step.phase),
        h9("span", null, time2((steps[i + 1]?.at || job.ended || now) - step.at))
      )))
    ),
    job.batches?.length > 0 && h9(
      "details",
      null,
      h9("summary", null, "AI \u5206\u6279\u8BA1\u5212 \xB7 " + job.batches.length + " \u6279"),
      h9("div", { className: "ai-detail" }, job.batches.map((ids, i) => h9("div", { key: i }, "\u7B2C " + (i + 1) + " \u6279 \xB7 " + (ids.length > 1 ? "\u5E76\u884C" : "\u5355\u9879") + " \xB7 " + ids.join("\u3001"))))
    ),
    job.plan && h9(
      "details",
      { open: job.state === "confirm" || void 0 },
      h9("summary", null, "\u7814\u53D1\u8BA1\u5212 \xB7 " + job.plan.length),
      h9(
        "div",
        { className: "ai-detail" },
        job.plan.map((item) => h9(
          "div",
          { key: item.id },
          h9("strong", null, item.id + " \xB7 " + item.goal),
          h9("div", null, item.acceptance),
          h9("div", { className: "ai-muted" }, item.files.join(" \xB7 ")),
          h9("div", null, itemProgress(job, item.id, now)),
          h9("div", { className: "ai-muted" }, item.requirements?.join(" \xB7 "))
        )),
        job.planNotes?.map((msg, i) => h9("div", { key: i }, msg))
      )
    ),
    job.excluded?.length > 0 && !report && h9(
      "details",
      null,
      h9("summary", null, "\u6392\u9664\u7684\u6765\u6E90 \xB7 " + job.excluded.length),
      h9("div", { className: "ai-detail" }, job.excluded.map((r) => h9("div", { key: r.id }, r.id + " \xB7 " + r.label + " \xB7 " + r.evidence)))
    ),
    job.files?.length > 0 && h9(
      "details",
      null,
      h9("summary", null, "\u53D8\u52A8\u6587\u4EF6 \xB7 " + job.files.length),
      h9("div", { className: "ai-detail" }, job.files.map((file) => h9("div", { key: file }, file)))
    ),
    job.diffs?.length > 0 && h9(
      "details",
      null,
      h9("summary", null, "\u4EE3\u7801\u5DEE\u5F02 \xB7 " + job.diffs.length),
      h9("div", { className: "ai-detail" }, job.diffs.map((diff, index2) => h9(Patch, { key: index2 + diff.blob, diff, index: index2, taskId: job.taskId })))
    ),
    job.skillEvidence?.length > 0 && h9(
      "details",
      null,
      h9("summary", null, "\u6280\u80FD\u6267\u884C\u4F9D\u636E \xB7 " + job.skillEvidence.length),
      h9("div", { className: "ai-detail" }, job.skillEvidence.map((proof, i) => h9(
        "div",
        { key: i },
        h9("b", null, proof.phase + " \xB7 " + proof.name),
        h9("div", { className: "ai-muted" }, proof.rule),
        h9("div", null, proof.action)
      )))
    ),
    report?.sourceCoverage?.length > 0 && h9(
      "details",
      null,
      h9("summary", null, "\u9010\u6761\u9A8C\u6536 \xB7 " + report.sourceCoverage.length),
      h9("div", { className: "ai-detail" }, report.sourceCoverage.map((r) => h9(
        "div",
        { key: r.id },
        h9("b", null, r.id + " \xB7 " + r.kind + (r.line ? " \u7B2C " + r.line + " \u884C" : "") + " \xB7 " + { passed: "\u901A\u8FC7", pending: "\u672A\u9A8C\u6536", excluded: "\u6392\u9664", failed: "\u672A\u901A\u8FC7" }[r.status]),
        h9("div", null, r.label),
        h9("div", { className: "ai-muted" }, [r.source, r.section, r.nodeId].filter(Boolean).join(" \xB7 ")),
        h9("div", { className: "ai-muted" }, [...r.tasks, r.evidence].join(" \xB7 "))
      )))
    ),
    report?.build === "skipped" && validation && h9(
      "details",
      null,
      h9("summary", null, "\u9759\u6001\u6821\u9A8C \xB7 AI \u53CD\u9988"),
      h9("div", { className: "ai-detail" }, [["staticChecks", "\u9759\u6001\u68C0\u67E5"], ["unitTests", "\u5355\u5143\u6D4B\u8BD5\u4EE3\u7801"], ["logicChecks", "\u811A\u672C\u903B\u8F91\u9A8C\u8BC1"]].map(([key, label2]) => h9("div", { key }, h9("b", null, label2), validation[key]?.length ? validation[key].map((line, i) => h9("div", { key: i }, line)) : h9("div", { className: "ai-muted" }, "\u672A\u63D0\u4F9B\u8BB0\u5F55"))))
    ),
    report && h9(
      "div",
      null,
      h9(
        "div",
        { className: "ai-metrics" },
        "\u9A8C\u6536\u901A\u8FC7 " + report.summary.completed + "/" + report.summary.total,
        report.build === "skipped" ? "\u5DE5\u7A0B\u6784\u5EFA\u4E0E\u6D4B\u8BD5\u5DF2\u8DF3\u8FC7" : "\u6784\u5EFA " + report.build + " \xB7 \u6D4B\u8BD5 " + report.tests
      ),
      report.issues.map((issue, i) => h9("div", { key: i }, issue)),
      h9("details", null, h9("summary", null, "\u67E5\u770B\u5B8C\u6574\u7814\u53D1\u62A5\u544A"), h9("pre", { className: "ai-report" }, JSON.stringify(report, null, 2)))
    )
  );
}
function JobCard({ job, now, offline, floating = false }) {
  const [fold, setFold] = useState7(false);
  const [detail, setDetail] = useState7(null);
  const [busy, setBusy] = useState7(false);
  const [preview, showPreview] = useState7(null);
  const [error, setError] = useState7("");
  useEffect6(() => {
    showPreview(null);
    setDetail(null);
    setError("");
  }, [job.attempt, job.state]);
  const live = active2(job);
  const review = job.kind === "development" && job.state === "needs_review" && job.mode !== "auto";
  const label2 = activityLabel(job, now, offline);
  async function perform(action2) {
    setBusy(true);
    setError("");
    try {
      if (action2 === "detail") {
        if (detail) setDetail(null);
        else setDetail(await api("ai/detail", { taskId: job.taskId }));
      } else {
        if (action2 === "cancel" && !window.confirm("\u7EC8\u6B62\u672C\u6B21\u5DE5\u4F5C\u6D41\uFF1F\u5DF2\u5199\u5165\u7684\u4EE3\u7801\u5C06\u4FDD\u7559\uFF0C\u7EC8\u6B62\u540E\u4E0D\u53EF\u7EED\u8DD1\u3002")) return;
        if (action2 === "accept" && !window.confirm("\u5DF2\u6838\u5BF9\u4EE3\u7801\u5DEE\u5F02\u548C\u672A\u9A8C\u8BC1\u9879\uFF0C\u786E\u8BA4\u4EBA\u5DE5\u9A8C\u6536\u5E76\u7EE7\u7EED\u5DE5\u4F5C\u6D41\uFF1F\u672A\u9A8C\u8BC1\u9879\u5C06\u4FDD\u7559\u3002")) return;
        if (action2 === "decline" && !window.confirm("\u4E0D\u901A\u8FC7\u5E76\u7EC8\u6B62\u5DE5\u4F5C\u6D41\uFF1F\u5DF2\u5199\u5165\u7684\u4EE3\u7801\u5C06\u4FDD\u7559\u3002")) return;
        const data = await post("ai/action", {
          taskId: job.taskId,
          runId: job.runId,
          attempt: job.attempt,
          action: action2,
          ...action2 === "resume" ? { token: preview.token } : review ? { token: job.reportId } : {}
        });
        if (action2 === "preview") showPreview(data);
        else showPreview(null);
      }
    } catch (e) {
      showPreview(null);
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const compact = fold && !review && job.state !== "confirm" && job.state !== "interrupted";
  return h9(
    "section",
    { className: floating ? "ws-ai ws-ai-float" : "ai-entry", "aria-label": kind(job) + "\u8FDB\u5EA6" },
    h9(
      "div",
      { className: "ai-row" },
      h9("strong", { className: "ai-fill" }, kind(job)),
      h9("span", { className: "ai-badge", style: { color: tone(job) } }, job.state === "needs_review" && job.mode === "auto" ? "\u5DF2\u7ED3\u675F \xB7 \u5F85\u590D\u6838" : states[job.state]),
      h9("span", null, time2((job.ended || now) - job.started)),
      floating && !review && job.state !== "confirm" && job.state !== "interrupted" && action(compact ? "\u5C55\u5F00" : "\u6536\u8D77", () => setFold(!fold))
    ),
    !compact && h9(
      "div",
      null,
      h9("div", { className: "ai-muted ai-fill", style: { marginTop: 5 } }, job.title + " \xB7 r" + job.revision + " \xB7 " + new Date(job.started).toLocaleString("zh-CN")),
      h9(
        "div",
        { className: "ai-row", style: { marginTop: 9 } },
        h9("b", { className: "ai-fill", title: job.phase }, job.phase),
        job.total > 0 && h9("span", null, job.finished + "/" + job.total)
      ),
      live && job.total > 0 && h9("progress", { value: job.finished, max: job.total, "aria-label": "\u672C\u9636\u6BB5\u8FDB\u5EA6" }),
      h9("div", { role: "status", style: { color: offline || label2.includes("\u6CA1\u6709\u65B0\u4E8B\u4EF6") ? "var(--ai-warn)" : tone(job) } }, label2),
      h9(
        "div",
        { className: "ai-metrics" },
        h9("span", null, "AI \u8C03\u7528 " + job.calls),
        h9("span", null, "\u4E8B\u4EF6 " + job.events),
        h9("span", null, "\u5DE5\u5177 " + job.tools),
        job.kind === "development" && h9("span", null, "\u4FEE\u590D " + job.repairs),
        job.kind === "development" && typeof job.verify === "boolean" && h9("span", null, job.verify ? "\u542B\u5DE5\u7A0B\u6784\u5EFA\u4E0E\u6D4B\u8BD5" : "\u4EC5\u9759\u6001\u6821\u9A8C"),
        job.receiptCorrections > 0 && h9("span", null, "\u56DE\u6267\u8865\u6B63 " + job.receiptCorrections + " \u6B21")
      ),
      live && job.workers?.length > 0 && h9("div", { className: "ai-detail" }, job.workers.map((w) => h9(
        "div",
        { key: w.id },
        h9("b", null, w.id + " \xB7 " + (w.correcting ? "\u8865\u6B63\u56DE\u6267 " + w.correcting : w.state)),
        " \xB7 " + time2(now - w.started),
        h9("div", { className: "ai-muted" }, w.file || job.plan?.find((item) => item.id === w.id)?.goal)
      ))),
      job.feedback?.length > 0 && h9(
        "details",
        null,
        h9("summary", null, "\u7814\u53D1\u53CD\u9988 \xB7 " + job.feedback.length + " \u6761"),
        h9("div", { className: "ai-detail" }, job.feedback.map((v, i) => h9("div", { key: i }, v)))
      ),
      job.skillWarnings?.length > 0 && h9(
        "details",
        { style: { color: "var(--ai-warn)" } },
        h9("summary", null, "\u6280\u80FD\u8B66\u544A " + job.skillWarnings.length + " \u6761 \xB7 \u4E0D\u963B\u585E\u6267\u884C"),
        h9("div", { className: "ai-detail" }, job.skillWarnings.map((message, i) => h9("div", { key: i }, message)))
      ),
      live && job.currentItem && h9("div", { className: "ai-fill", title: job.currentFile || job.plan?.find((i) => i.id === job.currentItem)?.files.join(" \xB7 ") }, job.currentItem + " \xB7 " + itemProgress(job, job.currentItem, now) + (job.currentFile ? " \xB7 " + job.currentFile : "")),
      job.coverage && h9("div", { className: "ai-muted" }, "\u6765\u6E90 " + job.coverage.total + " \xB7 \u7EB3\u5165 " + job.coverage.included + " \xB7 \u6392\u9664 " + job.coverage.excluded + " \xB7 \u901A\u8FC7 " + (job.coverage.passed || 0)),
      (floating || detail || job.state === "confirm") && h9(Detail2, { job: job.steps ? job : { ...detail?.job, ...job }, report: detail?.report, now }),
      review && !detail && h9("div", null, "\u5DE5\u4F5C\u6D41\u6B63\u5728\u7B49\u5F85\uFF0C\u8BF7\u67E5\u770B\u8BE6\u60C5\u540E\u9A8C\u6536\u3002"),
      job.checkpoint && (live || job.state === "interrupted") && h9("div", { className: "ai-muted" }, "\u65AD\u70B9 \xB7 \u5DF2\u6536\u56DE\u6267 " + (job.checkpoint.received ?? job.checkpoint.saved) + "/" + job.checkpoint.total + " \xB7 \u9A8C\u6536\u901A\u8FC7 " + job.checkpoint.saved + " \u9879 \xB7 " + new Date(job.checkpoint.at).toLocaleTimeString("zh-CN") + (job.attempt > 1 ? " \xB7 \u7EED\u8DD1 " + (job.attempt - 1) + " \u6B21" : "")),
      preview && job.state === "interrupted" && h9(
        "div",
        { className: "ai-detail" },
        h9("b", null, preview.pending ? "\u4E0A\u6B21\u5199\u5165\u672A\u6536\u5230\u5B8C\u6574\u56DE\u6267" : "\u5DF2\u6838\u5BF9 Git \u57FA\u7EBF"),
        h9("div", null, preview.pending ? "\u8BF7\u6838\u5BF9 " + preview.pending + " \u53CA\u4E0B\u5217\u6587\u4EF6\u3002\u786E\u8BA4\u540E\u7EE7\u7EED\u672A\u5B8C\u6210\u64CD\u4F5C\uFF0C\u53EF\u80FD\u518D\u6B21\u6267\u884C\u547D\u4EE4\u3002" : "\u590D\u7528\u672C\u6B21\u8FD0\u884C\u7684 UI Spec \u4E0E\u5DF2\u4FDD\u5B58\u7684\u6210\u679C\u3002"),
        preview.changed.map((file) => h9("div", { key: file }, file))
      ),
      h9(
        "div",
        { className: "ai-row", style: { marginTop: 8, flexWrap: "wrap" } },
        (!floating || !!job.reportId) && action(detail ? "\u6536\u8D77\u8BE6\u60C5" : "\u67E5\u770B\u8BE6\u60C5", () => perform("detail"), busy),
        review && detail?.report && action("\u4EBA\u5DE5\u9A8C\u6536\u901A\u8FC7", () => perform("accept"), busy || offline),
        review && detail?.report && action("\u4E0D\u901A\u8FC7\u5E76\u7EC8\u6B62", () => perform("decline"), busy || offline),
        job.state === "confirm" && action("\u786E\u8BA4\u5B9E\u65BD", () => perform("approve"), busy || offline),
        job.checkpoint && job.state === "running" && action(job.pauseRequested ? "\u6682\u505C\u4E2D" : "\u6682\u505C", () => perform("pause"), busy || offline || job.pauseRequested),
        job.checkpoint && job.state === "interrupted" && (preview ? action(preview.pending ? "\u5DF2\u6838\u5BF9\uFF0C\u7EE7\u7EED" : "\u786E\u8BA4\u7EE7\u7EED", () => perform("resume"), busy || offline) : action("\u4ECE\u65AD\u70B9\u7EE7\u7EED", () => perform("preview"), busy || offline)),
        live && action(job.kind === "development" ? "\u7EC8\u6B62\u5DE5\u4F5C\u6D41" : "\u505C\u6B62\u5DE5\u4F5C\u6D41", () => perform("cancel"), busy || offline)
      ),
      error && h9("div", { role: "alert" }, error)
    )
  );
}
function ActivityHistory({ doc }) {
  const [data, set] = useState7(null);
  const [offline, failed] = useState7(false);
  useEffect6(() => {
    let live = true, timer;
    async function poll() {
      try {
        const { project, id, revision } = doc;
        const value = await api("ai/history", { project, id, revision });
        if (live) {
          set(value);
          failed(false);
        }
      } catch {
        if (live) failed(true);
      }
      if (live) timer = setTimeout(poll, 1800);
    }
    void poll();
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [doc.project, doc.id, doc.revision]);
  return h9(
    "div",
    { className: "ws-ai" },
    h9("style", null, css4),
    offline && h9("div", { role: "alert" }, "\u8FDB\u5EA6\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8FDE"),
    data?.jobs?.length ? data.jobs.map((job) => h9(JobCard, { key: job.taskId, job, now: data.now, offline })) : h9("div", { className: "ai-muted" }, data ? "\u5F53\u524D\u9700\u6C42\u7248\u672C\u6682\u65E0 AI \u4EFB\u52A1\u3002\u751F\u6210 UI Spec \u548C\u6267\u884C\u7814\u53D1\u4EFB\u52A1\u65F6\u4F1A\u5728\u8FD9\u91CC\u663E\u793A\u8FDB\u5EA6\u3002" : "\u6B63\u5728\u8BFB\u53D6\u8FDB\u5EA6\u2026")
  );
}
function monitorAI(read2 = () => api("ai/live")) {
  let alive = true, timer, root, node2, last, hidden, selected, offline;
  function render() {
    if (!alive) return;
    const job = last?.jobs?.[0];
    const notice = last?.notice;
    const show = notice && notice.runId !== hidden;
    if (job || show || selected) {
      if (!root) {
        node2 = document.createElement("div");
        document.body.append(node2);
        root = createRoot(node2);
      }
      root.render(h9(
        "div",
        null,
        h9("style", null, css4),
        job && h9(JobCard, { key: job.taskId, job, now: last.now, offline, floating: true }),
        show && !selected && h9(FailureNotice, {
          item: notice,
          hide: () => {
            hidden = notice.runId;
            render();
          },
          open: () => {
            selected = hidden = notice.runId;
            render();
          }
        }),
        selected && h9(RunMonitor, { initial: selected, close: () => {
          selected = null;
          render();
        } })
      ));
    } else if (root) {
      root.render(null);
    }
  }
  async function poll() {
    let data;
    try {
      data = await read2();
    } catch {
    }
    if (!alive) return;
    if (data?.jobs) last = data;
    offline = !data;
    render();
    timer = setTimeout(poll, last?.jobs?.length ? 1e3 : 2200);
  }
  void poll();
  return () => {
    alive = false;
    clearTimeout(timer);
    root?.unmount();
    node2?.remove();
  };
}

// client.modules/capture-progress.js
import { createElement as h10, useState as useState8 } from "react";
import { createRoot as createRoot2 } from "react-dom/client";

// chrome-extension/timing.mjs
var phases = {
  queue: "\u7B49\u5F85\u9886\u53D6",
  approval: "\u7B49\u5F85\u6388\u6743",
  loading: "\u52A0\u8F7D Figma",
  scope: "\u8BC6\u522B\u8303\u56F4",
  structure: "\u590D\u5236\u4E0E\u89E3\u6790 JSON",
  export: "\u5BFC\u51FA PNG",
  verify: "\u590D\u6838\u9009\u533A",
  transfer: "\u4F20\u8F93\u8D44\u6599",
  save: "\u6821\u9A8C\u4E0E\u4FDD\u5B58"
};

// client.modules/capture-progress.js
var time3 = (ms) => ms < 1e3 ? ms + " ms" : (ms / 1e3).toFixed(1) + " \u79D2";
var results = { completed: "\u5DF2\u5B8C\u6210", needs_review: "\u91C7\u96C6\u5B8C\u6210 \xB7 \u8303\u56F4\u5F85\u6838\u5BF9", partial: "\u90E8\u5206\u5B8C\u6210", cancelled: "\u5DF2\u53D6\u6D88", failed: "\u5931\u8D25", expired: "\u5DF2\u8FC7\u671F" };
function PhaseTimes({ job }) {
  return h10(
    "div",
    { style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(138px,1fr))",
      gap: "3px 14px",
      fontSize: 12,
      fontVariantNumeric: "tabular-nums",
      lineHeight: "20px"
    } },
    Object.entries(phases).filter(([key]) => job.durations[key] != null).map(([key, label2]) => h10(
      "div",
      { key, style: { display: "flex", justifyContent: "space-between", gap: 4 } },
      h10("span", null, label2),
      h10("span", null, time3(job.durations[key]))
    ))
  );
}
function ProgressCard({ job }) {
  const [collapsed, toggle] = useState8(false);
  const [hidden, hide] = useState8(false);
  const { count, phase, state, message } = job;
  const done = results[state];
  if (hidden && done) return null;
  const color2 = done && state !== "completed" ? "#ffb490" : "#6edbc8";
  const countText = count ? count.unit === "\u4E0A\u4F20" ? count.current + "%" : count.unit + " " + count.current + "/" + count.total : "";
  return h10(
    "aside",
    { "aria-label": "\u8BBE\u8BA1\u7A3F\u91C7\u96C6\u8FDB\u5EA6", style: {
      position: "fixed",
      bottom: 16,
      right: 16,
      width: "min(358px, calc(100vw - 32px))",
      maxHeight: "calc(100vh - 32px)",
      overflow: "auto",
      overscrollBehavior: "contain",
      zIndex: 40,
      boxSizing: "border-box",
      padding: "12px 16px",
      background: "#192127",
      color: "#edf3f6",
      border: "1px solid #37534f",
      boxShadow: "0 6px 24px #0004",
      borderRadius: 12,
      font: "13px/1.6 system-ui,sans-serif",
      fontVariantNumeric: "tabular-nums"
    } },
    h10(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 8 } },
      h10("strong", { style: { color: color2, flex: 1 } }, "Figma \xB7 " + job.index + "/" + job.total + " \xB7 " + (done || phase)),
      h10("span", null, time3(job.elapsedMs)),
      h10("button", {
        type: "button",
        style: { color: color2, background: "transparent", border: 0, cursor: "pointer", font: "inherit" },
        onClick: () => done ? hide(true) : toggle(!collapsed)
      }, done ? "\u5173\u95ED" : collapsed ? "\u5C55\u5F00" : "\u6536\u8D77")
    ),
    (!collapsed || done) && h10(
      "div",
      { style: { marginTop: 6 } },
      h10("div", { role: "status", style: { overflowWrap: "anywhere" } }, message),
      !done && count && h10(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 10 } },
        h10("progress", { value: count.current, max: count.total, "aria-label": count.unit, style: { flex: 1, minWidth: 0, accentColor: color2 } }),
        countText
      ),
      h10("div", { style: { borderTop: "1px solid #ffffff24", marginTop: 9, paddingTop: 8, color: "#c1cdd2" } }, h10(PhaseTimes, { job }))
    )
  );
}
function monitorCaptures(read2 = () => api("capture/status")) {
  let alive = true, timer, root, node2;
  function clear() {
    root?.unmount();
    node2?.remove();
    root = node2 = void 0;
  }
  async function poll() {
    if (!alive) return;
    let data;
    try {
      data = await read2();
    } catch {
    }
    if (!alive) return;
    const job = data?.jobs?.[0];
    if (job) {
      if (!root) {
        node2 = document.createElement("div");
        document.body.append(node2);
        root = createRoot2(node2);
      }
      root.render(h10(ProgressCard, { key: job.requestId, job }));
    } else clear();
    timer = setTimeout(poll, job ? 900 : 2200);
  }
  void poll();
  return () => {
    alive = false;
    clearTimeout(timer);
    clear();
  };
}

// client.modules/environment.js
import { createElement as h13, useEffect as useEffect9, useRef as useRef8, useState as useState11 } from "react";

// client.modules/skills.js
import { createElement as h11, useEffect as useEffect7, useState as useState9, useRef as useRef7 } from "react";
var stages = { spec: "UI Spec \u8865\u5145", plan: "\u9700\u6C42\u89C4\u5212", work: "\u5F00\u53D1\u5B9E\u65BD", review: "\u4EE3\u7801\u9A8C\u6536" };
var sources = { builtin: "\u5185\u7F6E", project: "\u5DE5\u7A0B", user: "\u7528\u6237", codex: "Codex", import: "\u672C\u5730\u5BFC\u5165" };
var label = (o) => sources[o.source] + " \xB7 " + o.name + (o.version ? " v" + o.version : "") + (o.invalid ? "\uFF08\u4E0D\u53EF\u7528\uFF09" : "");
var auto = { spec: "auto", plan: "auto", work: "auto", review: "auto" };
function SkillPanel({ project, projectName, refresh }) {
  const [info, show] = useState9(null), [mapping, select] = useState9(auto);
  const [error, fail] = useState9(""), [notice, notify] = useState9(""), [busy, lock] = useState9(false);
  const [file, choose] = useState9(null), [name, rename] = useState9(""), [removing, remove] = useState9("");
  const upload = useRef7(null), seq = useRef7(0);
  async function request2(action2, values = {}, message = "") {
    const token = ++seq.current;
    fail("");
    lock(true);
    notify("");
    try {
      const payload = action2 === "status" ? { project } : { project, revision: info.revision, ...values };
      const next = await post("skills/" + action2, payload);
      if (token !== seq.current) return;
      show(next);
      if (action2 !== "status" || !dirty) select(next.mapping);
      notify(message);
      remove("");
      if (action2 === "import") {
        choose(null);
        rename("");
      }
    } catch (e) {
      if (token === seq.current) fail(e.message);
    } finally {
      if (token === seq.current) lock(false);
    }
  }
  useEffect7(() => {
    if (project) void request2("status");
    return () => {
      seq.current++;
    };
  }, [project, refresh]);
  async function pick(e) {
    const item = e.target.files[0];
    if (!item) return;
    e.target.value = "";
    choose(null);
    notify("");
    fail("");
    try {
      if (!/\.md$/i.test(item.name) || item.size > 36e4) throw Error("\u8BF7\u9009\u62E9\u4E0D\u8D85\u8FC7 360 KB \u7684 Markdown \u6587\u4EF6\u3002");
      const content3 = await item.text();
      const header = content3.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
      rename(header?.match(/^name:\s*["']?([a-zA-Z0-9_-]+)/m)?.[1] || (/^skill\.md$/i.test(item.name) ? "" : item.name.slice(0, -3)));
      choose({ content: content3, title: item.name });
    } catch (e2) {
      fail(e2.message);
    }
  }
  const dirty = !!info && Object.keys(stages).some((k) => mapping[k] !== info.mapping[k]);
  if (!project) return h11("small", null, "\u5148\u5728 workshop \u9009\u62E9\u9879\u76EE\uFF0C\u518D\u7BA1\u7406\u6280\u80FD\u3002");
  if (!info) return h11("small", { role: "status", className: error ? "lb-error" : "" }, error || "\u6B63\u5728\u68C0\u6D4B\u9879\u76EE\u6280\u80FD\u2026");
  const options = info.options;
  const imports = options.filter((o) => o.source === "import");
  const exists = imports.some((o) => o.name === name.trim());
  const status = error || notice || (busy ? "\u6B63\u5728\u540C\u6B65\u2026" : dirty ? "\u6620\u5C04\u672A\u4FDD\u5B58" : "");
  function field2(stage) {
    const value = mapping[stage], current = info.applied[stage];
    const missing = !["auto", "off"].includes(value) && !options.some((o) => o.id === value);
    const used = options.find((o) => o.id === current);
    return h11(
      "label",
      { key: stage, className: "ws-skill-field" },
      stages[stage],
      h11(
        "select",
        { "aria-label": stages[stage], value, disabled: busy, onChange: (e) => {
          select({ ...mapping, [stage]: e.target.value });
          notify("");
          fail("");
        } },
        h11("option", { value: "auto" }, stage === "spec" ? "\u5185\u7F6E figma-ui-pipeline" : info.mapping[stage] === "auto" && used ? "\u81EA\u52A8 \xB7 " + used.name : "\u81EA\u52A8\u5339\u914D"),
        stage !== "spec" && h11("option", { value: "off" }, "\u505C\u7528\u672C\u9636\u6BB5\u6280\u80FD"),
        missing && h11("option", { value, disabled: true }, "\u7F3A\u5931 \xB7 " + value),
        options.map((o) => h11("option", { key: o.id, value: o.id, disabled: o.invalid }, label(o)))
      ),
      value === info.mapping[stage] && used && h11("small", null, "\u5F53\u524D\u4F7F\u7528 " + label(used))
    );
  }
  return h11(
    "div",
    { className: "lb-stack ws-skills" },
    h11(
      "section",
      { className: "ws-probe lb-stack" },
      h11(
        "div",
        { className: "lb-row lb-wrap" },
        h11("strong", { className: "lb-grow" }, projectName || "\u5F53\u524D\u9879\u76EE"),
        h11("small", null, "\u5185\u7F6E " + options.filter((o) => o.source === "builtin" && !o.invalid).length + " \xB7 \u672C\u673A " + options.filter((o) => !["import", "builtin"].includes(o.source) && !o.invalid).length + " \xB7 \u5BFC\u5165 " + imports.length)
      ),
      !info.bound && h11("small", { className: "ws-warn" }, "\u5DE5\u7A0B\u672A\u7ED1\u5B9A\uFF0C\u6682\u65F6\u4EC5\u68C0\u6D4B\u7528\u6237\u76EE\u5F55\u4E0E\u5185\u7F6E\u6280\u80FD\u3002"),
      h11("div", { className: "ws-skill-grid" }, Object.keys(stages).map(field2)),
      h11("small", null, "UI Spec \u4FDD\u7559\u5185\u7F6E\u7BA1\u7EBF\u3002\u7814\u53D1\u8282\u70B9\u9009\u300C\u6839\u636E\u9879\u76EE\u81EA\u52A8\u5339\u914D\u300D\u65F6\u4F7F\u7528\u4EE5\u4E0A\u6620\u5C04\u3002\u6267\u884C\u65F6\u6309\u5B9E\u9645\u5DE5\u7A0B\u91CD\u65B0\u68C0\u6D4B\uFF0C\u6280\u80FD\u7F3A\u5931\u4EC5\u8B66\u544A\u3002"),
      info.warnings.map((m) => h11("small", { className: "ws-warn", key: m }, m)),
      h11(
        "div",
        { className: "lb-row lb-wrap" },
        button("\u6062\u590D\u81EA\u52A8\u5339\u914D", () => {
          select(auto);
          notify("");
          fail("");
        }, "lb-quiet", { disabled: busy }),
        h11("span", { className: "lb-grow" }),
        button("\u4FDD\u5B58\u6620\u5C04", () => request2("save", { mapping }, "\u9879\u76EE\u6280\u80FD\u5DF2\u4FDD\u5B58"), "lb-primary", { disabled: busy || !dirty })
      )
    ),
    h11("div", { className: error ? "lb-error" : "lb-accent", role: "status", style: { minHeight: 20 } }, status),
    h11(
      "section",
      { className: "ws-probe lb-stack" },
      h11(
        "div",
        { className: "lb-row" },
        h11("strong", { className: "lb-grow" }, "\u672C\u5730\u6280\u80FD"),
        h11("input", { hidden: true, ref: upload, type: "file", accept: ".md", onChange: pick }),
        button("\u5BFC\u5165 SKILL.md", () => upload.current.click(), "", { disabled: busy || dirty })
      ),
      h11("small", null, "\u53EA\u5B89\u88C5\u6240\u9009 Markdown \u6B63\u6587\u5230\u672C\u9879\u76EE\uFF0C\u4E0D\u590D\u5236\u811A\u672C\u6216\u5F15\u7528\u6587\u4EF6\u3002\u6620\u5C04\u540E\u4F1A\u968F\u5BF9\u5E94\u9636\u6BB5\u53D1\u9001\u7ED9 AI\uFF0C\u8BF7\u4EC5\u5BFC\u5165\u53EF\u4FE1\u5185\u5BB9\u3002"),
      file && h11(
        "div",
        { className: "ws-install" },
        h11("label", null, "\u6280\u80FD\u540D", h11("input", { value: name, placeholder: "team-feature-tdd", onChange: (e) => rename(e.target.value) })),
        h11("details", null, h11("summary", null, "\u9884\u89C8 \xB7 " + file.title), h11("pre", null, file.content)),
        h11(
          "div",
          { className: "lb-row" },
          button("\u53D6\u6D88", () => choose(null)),
          button(
            exists ? "\u786E\u8BA4\u66FF\u6362\u540C\u540D\u6280\u80FD" : "\u5B89\u88C5\u5230\u672C\u9879\u76EE",
            () => request2("import", { name: name.trim(), content: file.content, replace: exists }, "\u5DF2\u5B89\u88C5\u5230\u9879\u76EE\uFF0C\u8BF7\u5728\u4E0A\u65B9\u9009\u62E9\u9636\u6BB5\u5E76\u4FDD\u5B58\u6620\u5C04\u3002"),
            "lb-primary",
            { disabled: busy || dirty || !name.trim() }
          )
        )
      ),
      imports.map((o) => h11(
        "div",
        { key: o.id, className: "lb-row lb-wrap" },
        h11("span", { className: "lb-grow" }, o.name + (o.version ? " v" + o.version : "") + " \xB7 " + o.hash.slice(0, 8)),
        removing === o.name ? button("\u786E\u8BA4\u79FB\u9664\u5E76\u6062\u590D\u5173\u8054\u9636\u6BB5\u4E3A\u81EA\u52A8", () => request2("remove", { name: o.name }, "\u5DF2\u79FB\u9664\u6280\u80FD\u5E76\u91CD\u7F6E\u5173\u8054\u9636\u6BB5\u3002"), "", { disabled: busy || dirty }) : button("\u79FB\u9664", () => remove(o.name), "", { disabled: busy || dirty }),
        removing === o.name && button("\u53D6\u6D88", () => remove(""))
      ))
    ),
    h11(
      "details",
      { className: "ws-probe" },
      h11("summary", null, "\u67E5\u770B\u5185\u7F6E\u53CA\u672C\u673A\u68C0\u6D4B\u7ED3\u679C"),
      h11("p", null, "\u5DE5\u7A0B .agents/skills\u3001\u7528\u6237 ~/.agents/skills \u548C Codex \u6280\u80FD\u76EE\u5F55\u3002\u81EA\u52A8\u5339\u914D\u4F18\u5148\u4F7F\u7528\u540C\u540D\u5DE5\u7A0B\u6216\u7528\u6237\u6280\u80FD\u3002"),
      options.filter((o) => o.source !== "import").map((o) => h11("div", { key: o.id, className: o.invalid ? "ws-warn" : "" }, label(o)))
    )
  );
}

// client.modules/extension.js
import { createElement as h12, useEffect as useEffect8, useState as useState10, useSyncExternalStore } from "react";
function Connector({ bridge }) {
  const status = useSyncExternalStore(bridge.subscribe, bridge.snapshot);
  const [connection, show] = useState10(null);
  useEffect8(() => {
    let alive = true, timer;
    async function read2() {
      try {
        const data = await api("capture/status");
        if (alive) show(data.connection);
      } catch {
        if (alive) show({ message: "\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4E3B\u673A\u8FDE\u63A5\u72B6\u6001" });
      }
      if (alive) timer = setTimeout(read2, 3e3);
    }
    void read2();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [status.connected]);
  const health = connection && h12(
    "small",
    { className: connection.connected ? "lb-accent" : "", role: "status" },
    "\u4E3B\u673A\u68C0\u6D4B \xB7 " + connection.message + (connection.connected && !status.connected ? "\uFF08\u5176\u4ED6\u6807\u7B7E\u9875\uFF09" : "")
  );
  const [info, loaded] = useState10(null);
  const [retry, reload] = useState10(0);
  const [loadError, failed] = useState10(false);
  const [custom, setCustom] = useState10("");
  const [notice, tell] = useState10("");
  const [error, fail] = useState10("");
  const [busy, setBusy] = useState10(false);
  useEffect8(() => {
    let live = true;
    failed(false);
    api("extension").then((data) => {
      if (live) loaded(data);
    }).catch(() => {
      if (live) failed(true);
    });
    return () => {
      live = false;
    };
  }, [retry]);
  async function connect(id) {
    fail("");
    tell("");
    setBusy(true);
    try {
      await bridge.connect(id, info?.publicKey);
    } catch (e) {
      fail(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function copy(value, success) {
    fail("");
    try {
      await navigator.clipboard.writeText(value);
      tell(success);
    } catch {
      tell("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u590D\u5236\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u5E76\u590D\u5236\u4E0B\u65B9\u5185\u5BB9\u3002");
      fail(value);
    }
  }
  const flowx = globalThis.location?.origin + "/";
  const manage = "chrome://extensions/";
  const supported = typeof globalThis.chrome?.runtime?.sendMessage === "function";
  const row5 = (...items) => h12("div", { className: "lb-row lb-wrap" }, ...items);
  const secondary = (label2, action2) => button(label2, action2, "", { disabled: busy });
  const message = h12("small", { className: error ? "lb-error" : "", role: "status" }, error || notice || status.message);
  if (status.connected) return h12(
    "div",
    { className: "ws-install" },
    row5(h12("strong", { className: "lb-grow" }, "workshop \xB7 Figma \u91C7\u96C6"), secondary("\u65AD\u5F00\u8FDE\u63A5", () => {
      tell("");
      fail("");
      bridge.stop();
    })),
    health,
    h12("small", null, status.paired ? "\u5DF2\u914D\u5BF9\u672C\u673A\u3002\u4FDD\u6301\u672C\u6807\u7B7E\u9875\u5F00\u542F\uFF0C\u9884\u6388\u6743\u6D41\u7A0B\u5C06\u81EA\u52A8\u91C7\u96C6\u3002" : "\u666E\u901A\u6269\u5C55\u9700\u8981\u9010\u6279\u786E\u8BA4\u3002\u300C\u91C7\u96C6\u8BBE\u8BA1\u7A3F\u300D\u514D\u786E\u8BA4\u8BF7\u4F7F\u7528\u4E0A\u65B9\u7684\u4E13\u7528\u6D4F\u89C8\u5668\u3002"),
    !status.paired && info?.paired && h12("a", { href: info.paired, download: true }, "\u4E0B\u8F7D\u672C\u673A\u914D\u5BF9\u7248 ZIP"),
    message
  );
  return h12(
    "section",
    { className: "ws-install", "aria-label": "\u5B89\u88C5 Chrome \u6269\u5C55" },
    row5(
      h12("strong", { className: "lb-grow" }, "\u5B89\u88C5 Chrome \u6269\u5C55"),
      info?.download && h12("a", { href: info.download, download: true }, "\u4E0B\u8F7D\u6269\u5C55 ZIP \xB7 " + info.version)
    ),
    info?.paired && row5(h12("a", { href: info.paired, download: true }, "\u4E0B\u8F7D\u672C\u673A\u914D\u5BF9\u7248 ZIP"), h12("small", null, "\u5DF2\u914D\u7F6E\u9884\u6388\u6743\u7684\u4E13\u5C5E\u6D41\u7A0B\u4F7F\u7528\u6B64\u7248\u672C\uFF0C\u4EC5\u9650\u672C\u673A\u3002")),
    health,
    loadError ? row5(h12("span", null, "\u65E0\u6CD5\u8BFB\u53D6\u5B89\u88C5\u4FE1\u606F"), secondary("\u91CD\u8BD5", () => reload(retry + 1))) : !info ? h12("small", null, "\u6B63\u5728\u8BFB\u53D6\u968F\u9644\u6269\u5C55\u2026") : h12(
      "ol",
      null,
      h12("li", null, "\u5728 Chrome \u5730\u5740\u680F\u6253\u5F00 ", h12("code", null, manage), "\uFF0C\u5F00\u542F\u300C\u5F00\u53D1\u8005\u6A21\u5F0F\u300D\u3002"),
      h12("li", null, "\u70B9\u51FB\u300C\u52A0\u8F7D\u5DF2\u89E3\u538B\u7684\u6269\u5C55\u7A0B\u5E8F\u300D\uFF0C", info.directory ? "\u9009\u62E9\u4E0B\u65B9\u76EE\u5F55\u3002Mac \u53EF\u6309 \u21E7\u2318G \u7C98\u8D34\u8DEF\u5F84\u3002" : "\u89E3\u538B\u4E0B\u8F7D\u7684 ZIP \u5E76\u9009\u62E9\u542B manifest.json \u7684\u76EE\u5F55\u3002"),
      h12("li", null, "\u5728\u540C\u4E00 Chrome \u6253\u5F00\u672C\u673A Flowx\uFF0C\u5237\u65B0\u540E\u70B9\u300C\u68C0\u6D4B\u5E76\u8FDE\u63A5\u300D\u3002\u5DF2\u914D\u5BF9\u7684\u81EA\u52A8\u6D41\u7A0B\u53EF\u514D\u786E\u8BA4\u3002")
    ),
    info?.directory && row5(
      h12("input", {
        className: "lb-grow",
        readOnly: true,
        value: info.directory,
        "aria-label": "\u6269\u5C55\u76EE\u5F55",
        onFocus: (e) => e.target.select()
      }),
      secondary("\u590D\u5236\u6269\u5C55\u76EE\u5F55", () => copy(info.directory, "\u5DF2\u590D\u5236\u76EE\u5F55\uFF0C\u5728 Chrome \u9009\u62E9\u6587\u4EF6\u5939\u65F6\u7C98\u8D34\u5373\u53EF\u3002"))
    ),
    !supported && h12("small", null, "\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u8C03\u7528\u6269\u5C55\u3002\u8BF7\u5728\u5DF2\u5B89\u88C5\u6269\u5C55\u7684 Chrome \u4E2D\u91CD\u65B0\u6253\u5F00 Flowx\u3002"),
    row5(
      button(busy ? "\u8FDE\u63A5\u4E2D\u2026" : "\u68C0\u6D4B\u5E76\u8FDE\u63A5", () => connect(info.id), "lb-primary", { disabled: busy || !info?.id }),
      secondary("\u590D\u5236\u7BA1\u7406\u9875\u5730\u5740", () => copy(manage, "\u5DF2\u590D\u5236\uFF0C\u8BF7\u7C98\u8D34\u5230 Chrome \u5730\u5740\u680F\u3002")),
      secondary("\u590D\u5236 Flowx \u5730\u5740", () => copy(flowx, "\u5DF2\u590D\u5236\uFF0C\u8BF7\u7528 Chrome \u6253\u5F00 Flowx\u3002"))
    ),
    message,
    h12(
      "details",
      null,
      h12("summary", null, "\u624B\u52A8\u6307\u5B9A\u5176\u4ED6\u6269\u5C55 ID"),
      row5(
        h12("input", {
          "aria-label": "Chrome \u6269\u5C55 ID",
          placeholder: "32 \u4F4D\u6269\u5C55 ID",
          maxLength: 32,
          value: custom,
          className: "lb-grow",
          disabled: busy,
          onChange: (e) => setCustom(e.target.value)
        }),
        button("\u8FDE\u63A5\u6269\u5C55", () => connect(custom.trim()), "", { disabled: busy || !custom.trim() })
      )
    )
  );
}
function FigmaCapture({ bridge, project, projectName, refresh, figmaTarget }) {
  const [info, set] = useState10(null), [error, fail] = useState10(""), [busy, lock] = useState10("");
  const [target, edit] = useState10(figmaTarget || ""), [retry, reload] = useState10(0), [edited, mark2] = useState10(false);
  const [pollError, report] = useState10(""), [backup, expand] = useState10(false);
  const state = info?.state, check = info?.check, test = info?.test, setup = info?.setup;
  const installing = setup?.state === "busy", testing = state === "testing", running = state === "busy";
  const login = state === "login", enabled = state === "ready" || running || testing;
  const pending = running || testing || installing || state === "checking" || state === "opening" || state === "closing";
  useEffect8(() => {
    if (busy) return;
    let live = true, timer;
    async function read2() {
      try {
        const data = await api("capture/browser", project ? { project } : {});
        if (!live) return;
        set(data);
        report("");
        if (data.setup?.state === "busy" || ["busy", "testing", "checking", "opening", "closing", "login"].includes(data.state))
          timer = setTimeout(read2, data.state === "login" ? 2500 : 1e3);
      } catch (err) {
        if (live) report(err.message);
      }
    }
    void read2();
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [project, refresh, busy, retry]);
  async function change(action3) {
    if (busy) return;
    lock(action3);
    fail("");
    if (action3 === "test") mark2(true);
    try {
      const body = { project: project || void 0, action: action3 };
      if (action3 === "test") body.target = target.trim();
      set(await post("capture/browser", body));
      if (action3 === "test") mark2(false);
    } catch (err) {
      fail(err.message);
      return;
    } finally {
      lock("");
    }
  }
  const disabled = !!busy || pending;
  const action2 = (text4, id, primary = false, off = disabled) => button(text4, () => change(id), primary ? "lb-primary" : "", { disabled: off });
  const row5 = (...children) => h12("div", { className: "lb-row lb-wrap" }, ...children);
  const note3 = (message, kind2) => h12("small", {
    role: kind2 === "failed" ? "alert" : "status",
    className: kind2 === "failed" ? "lb-error" : kind2 === "ok" ? "lb-accent" : ""
  }, message);
  const section = (...children) => h12("div", { className: "ws-browser-step" }, ...children);
  const label2 = running ? "\u6B63\u5728\u540E\u53F0\u91C7\u96C6" : testing ? "\u6B63\u5728\u6D4B\u8BD5\u91C7\u96C6" : state === "checking" || ["enable", "verify"].includes(busy) ? "\u6B63\u5728\u9A8C\u8BC1\u767B\u5F55\u2026" : enabled ? !info.compatible ? "\u9700\u8981\u66F4\u65B0 Chrome" : check?.ok === false ? "\u767B\u5F55\u5F85\u9A8C\u8BC1" : "\u540E\u53F0\u91C7\u96C6\u5DF2\u542F\u7528" : login ? info.closed ? "\u7B49\u5F85\u9A8C\u8BC1" : "\u7B49\u5F85\u767B\u5F55" : info?.enabled ? "\u672A\u627E\u5230\u4E13\u7528\u767B\u5F55\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55" : "\u672A\u542F\u7528";
  return h12(
    "div",
    { className: "lb-stack" },
    h12(
      "section",
      { className: "ws-install", "aria-label": "Figma \u540E\u53F0\u91C7\u96C6" },
      row5(h12("strong", { className: "lb-grow" }, "Figma \u540E\u53F0\u91C7\u96C6 \xB7 \u63A8\u8350"), note3(label2, enabled && info.compatible && check?.ok !== false ? "ok" : "")),
      h12("small", null, "\u4F7F\u7528\u72EC\u7ACB\u7684 Chrome \u767B\u5F55\u73AF\u5883\uFF0C\u65E0\u9700\u5B89\u88C5\u6269\u5C55\u6216\u9010\u6279\u786E\u8BA4\u3002"),
      !info && !error && !pollError && note3("\u6B63\u5728\u68C0\u6D4B\u672C\u673A Chrome\u2026"),
      info && section(
        row5(
          h12("strong", { className: "lb-grow" }, "1. Chrome \u6D4F\u89C8\u5668"),
          note3(!info.available ? "\u672A\u5B89\u88C5\u6216\u672A\u627E\u5230" : (info.managed ? "\u4E13\u7528 Chrome " : "\u672C\u673A\u6D4F\u89C8\u5668 ") + (info.version || "\u7248\u672C\u672A\u77E5") + (info.compatible ? " \xB7 \u53EF\u7528" : ""), info.compatible ? "ok" : "failed")
        ),
        !info.compatible && h12("small", null, "\u8BF7\u5B89\u88C5 Chrome 146 \u6216\u66F4\u9AD8\u7248\u672C\uFF0C\u5B8C\u6210\u540E\u53EF\u91CD\u65B0\u68C0\u6D4B\u3002"),
        (!info.compatible || info.managed) && info.supported && h12("small", null, "\u4ECE Google \u4E0B\u8F7D\u4E13\u7528\u6D4F\u89C8\u5668\uFF0C\u4EC5\u4F9B workshop \u4F7F\u7528\uFF0C\u4E0D\u66FF\u6362\u7CFB\u7EDF Chrome\u3002"),
        (installing || !info.compatible || info.managed) && row5(
          installing ? action2("\u53D6\u6D88\u5B89\u88C5", "cancel-install", false, !!busy) : (!info.compatible || info.managed) && info.supported && action2(info.managed ? "\u68C0\u67E5\u5E76\u66F4\u65B0\u4E13\u7528 Chrome" : "\u4E00\u952E\u4E0B\u8F7D\u5B89\u88C5 Chrome", "install", !info.compatible, disabled || login),
          !info.compatible && h12("a", { href: "https://www.google.com/chrome/", target: "_blank", rel: "noreferrer" }, "\u624B\u52A8\u4E0B\u8F7D Chrome \u2197")
        ),
        setup && note3(setup.message + (setup.percent != null ? " \xB7 " + setup.percent + "%" : ""), setup.state),
        installing && h12("progress", { max: 100, value: setup.percent, "aria-label": "Chrome \u5B89\u88C5\u8FDB\u5EA6" })
      ),
      !project ? note3("\u5148\u9009\u62E9\u9879\u76EE\uFF0C\u518D\u767B\u5F55 Figma\u3002") : info && section(
        h12("strong", null, "2. Figma \u767B\u5F55 \xB7 " + projectName),
        h12("small", null, login ? info.closed ? "\u4E13\u7528\u7A97\u53E3\u5DF2\u5173\u95ED\u3002\u5DF2\u770B\u5230 Figma \u6587\u4EF6\u5217\u8868\u53EF\u76F4\u63A5\u9A8C\u8BC1\uFF0C\u672A\u5B8C\u6210\u767B\u5F55\u8BF7\u91CD\u65B0\u6253\u5F00\u3002" : "\u8BF7\u5728\u666E\u901A Chrome \u4E13\u7528\u7A97\u53E3\u4E2D\u5B8C\u6210\u767B\u5F55\uFF0C\u53EF\u9009\u62E9 Google\u3002\u770B\u5230 Figma \u6587\u4EF6\u5217\u8868\u540E\u518D\u70B9\u9A8C\u8BC1\u3002\u9A8C\u8BC1\u65F6\u4F1A\u5148\u9000\u51FA\u4E13\u7528\u7A97\u53E3\uFF0C\u518D\u68C0\u67E5\u767B\u5F55\u72B6\u6001\u3002" : enabled ? info.windowed ? "\u9690\u85CF\u91C7\u96C6\u4F7F\u7528\u666E\u901A Chrome \u7684\u540E\u53F0\u9875\u9762\uFF0C\u65E0\u9700\u5207\u6362\u7A97\u53E3\u6216\u9010\u6279\u786E\u8BA4\u3002" : "\u81EA\u52A8\u6A21\u5F0F\u4F18\u5148\u4F7F\u7528\u65E0\u754C\u9762 Chrome\uFF0C\u9047\u5230 CloudFront 403 \u4F1A\u5C1D\u8BD5 Chrome \u9690\u85CF\u9875\u9762\u3002" : "\u542F\u7528\u540E\u53EF\u540E\u53F0\u91C7\u96C6\u672C\u9879\u76EE\u9700\u6C42\u4E2D\u5F15\u7528\u7684\u8BBE\u8BA1\u3002\u91CD\u542F\u4FDD\u7559\u4E13\u7528\u767B\u5F55\u3002"),
        check ? note3(check.message + " \xB7 " + new Date(check.at).toLocaleString(), check.ok ? "ok" : "failed") : enabled && note3("\u5C1A\u672A\u9A8C\u8BC1\u672C\u6B21\u767B\u5F55\uFF0C\u53EF\u70B9\u51FB\u300C\u9A8C\u8BC1\u767B\u5F55\u300D\u68C0\u67E5\u6587\u4EF6\u5217\u8868\u3002"),
        row5(
          login && action2("\u9A8C\u8BC1\u767B\u5F55\u5E76\u542F\u7528", "enable", true, disabled || !info.compatible),
          !enabled && (!login || info.closed) && action2(login ? "\u91CD\u65B0\u6253\u5F00\u767B\u5F55\u7A97\u53E3" : "\u767B\u5F55 Figma", "login", !login, disabled || !info.compatible),
          enabled && action2("\u9A8C\u8BC1\u767B\u5F55", "verify", false, disabled || !info.compatible),
          enabled && action2("\u91CD\u65B0\u767B\u5F55", "login", false, disabled || !info.compatible),
          enabled && action2(info.windowed ? "\u5207\u6362\u5230\u81EA\u52A8\u6A21\u5F0F" : "\u4F7F\u7528\u9690\u85CF\u91C7\u96C6", info.windowed ? "headless" : "windowed", false, disabled || !info.compatible),
          (login || info.enabled) && action2(info.enabled ? "\u5173\u95ED\u5E76\u6E05\u9664\u767B\u5F55" : "\u53D6\u6D88\u767B\u5F55", "disable")
        )
      ),
      project && info && section(
        h12("strong", null, "3. \u6D4B\u8BD5\u91C7\u96C6"),
        h12("input", {
          className: "ws-test-link",
          value: target,
          disabled: disabled || !enabled,
          "aria-label": "\u6D4B\u8BD5 Figma \u8282\u70B9\u94FE\u63A5",
          placeholder: "\u7C98\u8D34\u5305\u542B node-id \u7684 Figma \u94FE\u63A5",
          onChange: (e) => {
            mark2(true);
            edit(e.target.value);
          }
        }),
        h12("small", null, "\u8BD5\u53D6\u4E00\u5F20\u8BBE\u8BA1\u7A3F\u7684\u56FE\u5C42 JSON \u548C 2\xD7 \u539F\u751F PNG\u3002\u4E0D\u4F1A\u4FDD\u5B58\u8D44\u6599\u6216\u542F\u52A8\u5DE5\u4F5C\u6D41\uFF0C\u53EF\u80FD\u66F4\u65B0\u526A\u8D34\u677F\u3002"),
        row5(testing ? action2("\u53D6\u6D88\u6D4B\u8BD5", "cancel-test", false, !!busy) : action2("\u4E00\u952E\u6D4B\u8BD5\u91C7\u96C6", "test", true, disabled || !enabled || !info.compatible || !target.trim())),
        test && !edited && note3([
          test.ended ? "\u4E0A\u6B21\u6D4B\u8BD5 " + new Date(test.started).toLocaleTimeString() : "\u6D4B\u8BD5\u4E2D",
          test.rootId && "\u76EE\u6807 " + test.rootId,
          (test.state === "failed" ? "\u6D4B\u8BD5\u5931\u8D25 \xB7 " : "") + test.message,
          Math.max(0, Math.round(((test.ended || Date.now()) - test.started) / 1e3)) + " \u79D2"
        ].filter(Boolean).join(" \xB7 "), test.state)
      ),
      (error || pollError) && row5(note3(error || pollError, "failed"), button("\u91CD\u8BD5\u68C0\u6D4B", () => {
        fail("");
        reload((n) => n + 1);
      }, "", { disabled: !!busy }))
    ),
    h12(
      "details",
      { onToggle: (e) => expand(e.currentTarget.open) },
      h12("summary", null, "\u5907\u7528\u65B9\u6848 \xB7 Chrome \u6269\u5C55\u91C7\u96C6"),
      h12("p", null, "\u5DF2\u542F\u7528\u540E\u53F0\u91C7\u96C6\u7684\u9879\u76EE\u4F1A\u4F18\u5148\u4F7F\u7528\u4E13\u7528\u6D4F\u89C8\u5668\u3002\u5173\u95ED\u540E\u53F0\u91C7\u96C6\u4F1A\u6E05\u9664\u6B64\u9879\u76EE\u7684\u4E13\u7528\u767B\u5F55\u3002"),
      backup && h12(Connector, { bridge })
    )
  );
}

// client.modules/environment.js
var statuses = { connected: "\u5DF2\u8FDE\u63A5", disconnected: "\u5DF2\u65AD\u5F00", unverified: "\u5F85\u91CD\u65B0\u9A8C\u8BC1", expired: "\u6388\u6743\u8FC7\u671F", unavailable: "\u4E0D\u53EF\u7528", error: "\u68C0\u67E5\u5931\u8D25" };
var time4 = (ms) => new Date(ms).toLocaleString("zh-CN", { hour12: false });
var small = (text4, cls = "") => h13("small", { className: cls }, text4);
var row2 = (label2, value, tone2 = "") => h13(
  "div",
  { className: "ws-fact", key: label2 },
  h13("span", null, label2),
  h13("span", { className: tone2 }, value)
);
var tag = (ok3) => ok3 ? "lb-accent" : "ws-warn";
var card = (...content3) => h13("section", { className: "ws-probe" }, ...content3);
var head = (name, action2) => h13("div", { className: "lb-row lb-wrap" }, h13("strong", { className: "lb-grow" }, name), action2);
async function read(path2, signal) {
  const response = await fetch("/api/" + path2, { signal: AbortSignal.any([signal, AbortSignal.timeout(15e3)]), cache: "no-store" });
  if (!response.ok) throw Error();
  return response.json();
}
async function catalog(agent, signal) {
  if (!agent.loaded || !agent.ready && !agent.app) return { issue: agent.issue };
  const models = await read("agent/models/codex", signal).catch(() => null);
  const list2 = Array.isArray(models) ? models.filter((m) => m && typeof m.id === "string" && m.id) : [];
  const current = list2.find((m) => m.default);
  const apps = agent.app ? await read("apps?local=1", signal).catch(() => null) : null;
  const app = Array.isArray(apps) ? apps.find((a) => a.id === agent.app) : null;
  const status = app?.status;
  const blocked = agent.app && status !== "connected";
  const issue = blocked ? "\u8BF7\u5230 Flowx \u7684 Apps \u68C0\u67E5 ChatGPT-Codex \u8FDE\u63A5\u540E\u91CD\u65B0\u68C0\u6D4B\u3002" : !list2.length ? "\u65E0\u6CD5\u83B7\u53D6\u6A21\u578B\u76EE\u5F55\uFF0C\u8BF7\u68C0\u67E5\u672C\u673A Codex \u767B\u5F55\u548C\u7F51\u7EDC\u3002" : "";
  return {
    name: app?.name || "Codex",
    connection: agent.app ? statuses[status] || "\u672A\u83B7\u53D6" : "\u65E0\u9700 Apps \u7ED1\u5B9A",
    method: app?.method === "local" ? "\u672C\u673A" : app?.method,
    connected: agent.app ? status === "connected" : void 0,
    count: list2.length,
    model: current?.id || "",
    label: current?.name || current?.id,
    images: current?.images,
    issue
  };
}
function AgentPanel({ data, models, busy, onTest, error, checking }) {
  const { agent, last, binding: b } = data;
  const pending = !models;
  const issue = models?.issue;
  const ok3 = !!models?.count && !issue && agent.ready;
  return h13(
    "div",
    { className: "lb-stack" },
    card(
      head("Agent \u4E0E\u6A21\u578B", button(busy ? "\u6B63\u5728\u6D4B\u8BD5\u2026" : "\u6D4B\u8BD5\u8FDE\u63A5", onTest, "lb-primary", { disabled: checking || !ok3 || busy || data.testing })),
      row2("Flowx Agent", agent.loaded ? "\u670D\u52A1\u5DF2\u52A0\u8F7D" : "\u670D\u52A1\u672A\u52A0\u8F7D", tag(agent.loaded)),
      row2("\u63D0\u4F9B\u65B9", models?.name || (!pending ? "\u4E0D\u53EF\u7528" : "\u6B63\u5728\u68C0\u6D4B\u2026")),
      models?.connection && row2("\u5E94\u7528\u8FDE\u63A5", [models.connection, models.method].filter(Boolean).join(" \xB7 "), tag(models.connected !== false)),
      row2("\u6A21\u578B\u76EE\u5F55", pending ? "\u6B63\u5728\u8BFB\u53D6\u2026" : models.count ? models.count + " \u4E2A\u6A21\u578B" : "\u4E0D\u53EF\u7528", pending ? "" : tag(models.count)),
      models?.count > 0 && row2("\u76EE\u5F55\u9ED8\u8BA4\u6A21\u578B", models.label || "\u672A\u6307\u5B9A\uFF0C\u968F Codex \u914D\u7F6E"),
      typeof models?.images === "boolean" && row2("\u56FE\u7247\u8F93\u5165", models.images ? "\u652F\u6301" : "\u4E0D\u652F\u6301", tag(models.images)),
      (issue || agent.issue) && small(issue || agent.issue, "ws-warn"),
      h13(
        "div",
        { role: "status", className: "ws-result" },
        busy || data.testing ? "\u7B49\u5F85\u6A21\u578B\u56DE\u590D\uFF0C\u6700\u957F 45 \u79D2\u2026" : error ? small(error, "lb-error") : last ? h13(
          "div",
          null,
          h13("strong", { className: tag(last.ok) }, "\u4E0A\u6B21\u6D4B\u8BD5 \xB7 " + last.message),
          h13("div", null, small([last.model || "Codex \u81EA\u52A8\u9009\u62E9", last.ms + " ms", time4(last.at)].join(" \xB7 ")))
        ) : "\u5C1A\u672A\u6D4B\u8BD5\u6A21\u578B\u56DE\u590D"
      ),
      small("\u6D4B\u8BD5\u4F1A\u5728 Flowx \u65B0\u5EFA\u4E00\u6B21\u53EA\u8BFB\u4F1A\u8BDD\uFF0C\u53D1\u9001\u56FA\u5B9A\u77ED\u53E5\uFF0C\u4E0D\u9644\u5E26\u9879\u76EE\u8D44\u6599\u3002\u53EF\u80FD\u6D88\u8017\u6A21\u578B\u989D\u5EA6\u3002")
    ),
    card(
      head("\u9879\u76EE\u4E0E\u670D\u52A1"),
      row2("\u5F53\u524D\u9879\u76EE", b?.name || "\u6682\u65E0\u9879\u76EE"),
      b && row2("\u5DE5\u7A0B\u7ED1\u5B9A", b.bound ? "\u5DF2\u7ED1\u5B9A \xB7 " + b.agent : b.issue, tag(b.bound)),
      b?.cwd && row2("\u5DE5\u7A0B\u76EE\u5F55", b.cwd),
      row2("\u9700\u6C42\u8D44\u6599\u5E93", data.blobs ? "Blob \u53EF\u7528" : "Blob \u4E0D\u53EF\u7528", tag(data.blobs)),
      row2("\u5DE5\u4F5C\u6D41\u670D\u52A1", data.workflows ? "\u5DF2\u52A0\u8F7D" : "\u672A\u52A0\u8F7D", tag(data.workflows))
    )
  );
}
function Tools({ tools, settings }) {
  const [msg, setMsg] = useState11("");
  if (!tools) return small("\u6B63\u5728\u68C0\u67E5\u4E3B\u673A\u5DE5\u5177\u548C\u5DE5\u7A0B\u6587\u4EF6\u2026");
  if (tools.error) return small("\u5DE5\u5177\u68C0\u6D4B\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u68C0\u6D4B\u3002", "lb-error");
  const { binding: b, files, rows, devices, command } = tools;
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setMsg("\u5DF2\u590D\u5236\uFF0C\u8BF7\u5728\u9879\u76EE\u8BBE\u7F6E\u4E2D\u6838\u5BF9\u5E76\u4FDD\u5B58\u3002");
    } catch {
      setMsg("\u8BF7\u624B\u52A8\u590D\u5236\u4E0A\u65B9\u547D\u4EE4\u3002");
    }
  }
  return h13(
    "div",
    { className: "lb-stack" },
    card(
      head(b?.name || "\u5DE5\u7A0B\u914D\u7F6E", b && button("\u9879\u76EE\u8BBE\u7F6E", settings)),
      b?.bound ? row2("\u5DE5\u7A0B\u76EE\u5F55", b.cwd) : small(b?.issue || "\u5BFC\u5165\u5E76\u7ED1\u5B9A\u5DE5\u7A0B\u540E\uFF0C\u53EF\u68C0\u6D4B\u9879\u76EE\u6587\u4EF6\u3002", "ws-warn"),
      files.workspaces.length > 0 && row2("Workspace", files.workspaces.join("\u3001")),
      files.projects.length > 0 && row2("Xcode \u5DE5\u7A0B", files.projects.join("\u3001")),
      files.schemes.length > 0 && row2("\u5171\u4EAB Scheme", files.schemes.join("\u3001")),
      b?.bound && /iOS|macOS/.test(b.platform) && !files.projects.length && !files.workspaces.length && small("\u5728\u5DE5\u7A0B\u6839\u76EE\u5F55\u3001ios \u548C macos \u4E2D\u5747\u672A\u53D1\u73B0 Xcode \u5DE5\u7A0B\u3002", "ws-warn"),
      b?.bound && row2("\u6784\u5EFA\u6B65\u9AA4", b.build ? "\u5DF2\u586B\u5199\uFF0C\u5C1A\u672A\u6267\u884C" : "\u672A\u914D\u7F6E\uFF0C\u8BF7\u5728\u9879\u76EE\u8BBE\u7F6E\u4E2D\u586B\u5199", tag(b.build)),
      command && h13(
        "details",
        null,
        h13("summary", null, "\u6784\u5EFA\u547D\u4EE4\u5EFA\u8BAE \xB7 " + devices[0].name + " \xB7 iOS " + devices[0].os),
        h13("pre", null, command),
        button("\u590D\u5236\u547D\u4EE4", copy),
        small(msg || "\u8BF7\u5148\u786E\u8BA4 Scheme \u548C\u8BBE\u5907\uFF0C\u68C0\u6D4B\u4E0D\u4F1A\u4FEE\u6539\u8BBE\u7F6E\u6216\u6267\u884C\u6784\u5EFA\u3002")
      )
    ),
    card(
      head("\u672C\u673A\u5DE5\u5177", small(time4(tools.at))),
      rows.map((r) => row2(r.label, r.value, tag(r.ok))),
      devices?.length > 0 && h13(
        "details",
        null,
        h13("summary", null, "\u67E5\u770B\u53EF\u7528\u6A21\u62DF\u5668"),
        devices.map((d) => h13("div", { key: d.id }, d.name + " \xB7 iOS " + d.os + (d.booted ? " \xB7 \u5DF2\u542F\u52A8" : "")))
      ),
      small("\u5DE5\u5177\u8DEF\u5F84\u8868\u793A\u627E\u5230\u4E86\u53EF\u6267\u884C\u6587\u4EF6\uFF0C\u672A\u9A8C\u8BC1\u4F9D\u8D56\u548C\u7F16\u8BD1\u7ED3\u679C\u3002")
    )
  );
}
function DocmostPanel({ refresh }) {
  const [status, setStatus] = useState11(null);
  const [busy, setBusy] = useState11(false);
  const [error, fail] = useState11("");
  const form = useRef8(null), lock = useRef8(false);
  const [site, setSite] = useState11(null);
  const [message, notify] = useState11("");
  const installing = status?.installation?.phase === "running";
  useEffect9(() => {
    if (!installing) return;
    let live = true, timer;
    async function poll() {
      try {
        const next = await api("docmost");
        if (!live) return;
        if (lock.current) {
          timer = setTimeout(poll, 1200);
          return;
        }
        setStatus(next);
        if (next.installation?.phase === "running") timer = setTimeout(poll, 1200);
      } catch {
        if (live) fail("\u5B89\u88C5\u8FDB\u5EA6\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u68C0\u6D4B\u3002");
      }
    }
    timer = setTimeout(poll, 1e3);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [installing, refresh]);
  useEffect9(() => {
    let live = true;
    async function read2() {
      try {
        const data = await api("docmost");
        if (!live) return;
        setStatus(data);
        if (data.installed && data.remembered && !data.connected && !data.needsLogin) {
          setBusy(true);
          const result = await post("docmost/restore", {});
          if (live) setStatus(result);
        }
      } catch (err) {
        if (live) fail(err.message || "\u65E0\u6CD5\u68C0\u67E5 Docmost MCP\u3002");
      } finally {
        if (live) setBusy(false);
      }
    }
    fail("");
    notify("");
    void read2();
    return () => {
      live = false;
    };
  }, [refresh]);
  const signed = status?.remembered || status?.connected;
  async function change(action2) {
    if (!status || busy || lock.current) return;
    const input = {};
    if (action2 === "site") Object.assign(input, { origin: site, previous: status.origin });
    if (action2 === "install") input.confirm = true;
    if (action2 === "connect") {
      const fields2 = form.current.elements;
      Object.assign(input, {
        origin: status.origin,
        email: fields2.email.value.trim(),
        password: fields2.password.value,
        remember: !!fields2.remember?.checked
      });
      fields2.password.value = "";
    }
    lock.current = true;
    setBusy(true);
    fail("");
    notify("");
    try {
      const result = await post("docmost/" + action2, input);
      setStatus(result);
      if (action2 === "site") {
        setSite(null);
        notify("\u7AD9\u70B9\u5DF2\u4FDD\u5B58");
      }
      if (action2 === "connect") notify("\u8FDE\u63A5\u6D4B\u8BD5\u901A\u8FC7");
      if (action2 === "disconnect") setSite(null);
    } catch (err) {
      fail(err.message);
      try {
        setStatus(await api("docmost"));
      } catch {
      }
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  const state = !status ? "\u68C0\u67E5\u4E2D\u2026" : status.connected ? "\u5DF2\u8FDE\u63A5" : !status.installed ? "\u672A\u5B89\u88C5" : status.needsLogin ? "\u9700\u91CD\u65B0\u767B\u5F55" : status.remembered ? busy ? "\u6B63\u5728\u6062\u590D\u767B\u5F55\u2026" : "\u767B\u5F55\u5DF2\u4FDD\u5B58 \xB7 \u672A\u8FDE\u63A5" : "\u672A\u8FDE\u63A5";
  const edited = site !== null && site !== status?.origin;
  return card(
    head("Docmost MCP"),
    row2("\u8FDE\u63A5\u72B6\u6001", installing ? "\u6B63\u5728\u5B89\u88C5\u2026" : state, tag(status?.connected)),
    status && h13(
      "div",
      { className: "lb-stack ws-docmost" },
      status.installed ? small("\u5DF2\u68C0\u6D4B\u5230\u672C\u673A docmost-mcp-oss " + (status.version || " \xB7 \u7248\u672C\u672A\u77E5")) : h13(
        "div",
        { className: "ws-install" },
        head("Docmost MCP 0.6.0", button(installing ? "\u6B63\u5728\u5B89\u88C5\u2026" : "\u4E00\u952E\u5B89\u88C5", () => change("install"), "lb-primary", { disabled: busy || installing })),
        small("\u5B89\u88C5\u81F3\u5F53\u524D\u7528\u6237\u76EE\u5F55\u3002\u4F18\u5148\u4F7F\u7528\u672C\u673A uv\u3002\u7F3A\u5C11\u65F6\uFF0CMac \u81EA\u52A8\u4E0B\u8F7D\u5E76\u6821\u9A8C\u4E34\u65F6\u5DE5\u5177\uFF0C\u5176\u4ED6\u7CFB\u7EDF\u9700\u8981 Python 3 \u548C pip\u3002\u9700\u8981\u8054\u7F51\u3002"),
        h13(
          "details",
          null,
          h13("summary", null, "\u624B\u52A8\u5B89\u88C5\u6307\u5F15"),
          h13("pre", null, "uv tool install docmost-mcp-oss==0.6.0"),
          small("\u5982\u672C\u673A\u6CA1\u6709 uv\uFF0C\u8BF7\u5148\u6309 "),
          h13("a", { href: "https://docs.astral.sh/uv/getting-started/installation/", target: "_blank", rel: "noopener noreferrer" }, "uv \u5B89\u88C5\u6307\u5357"),
          small(" \u5B8C\u6210\u51C6\u5907\u3002\u5728\u7EC8\u7AEF\u6267\u884C\u4E0A\u9762\u7684\u547D\u4EE4\u540E\u70B9\u51FB\u300C\u91CD\u65B0\u68C0\u6D4B\u300D\u3002")
        )
      ),
      !signed && status.installation?.message && h13("div", { role: "status", className: status.installation.phase === "failed" ? "lb-error" : "lb-accent" }, status.installation.message),
      h13(
        "label",
        null,
        "\u7AD9\u70B9\u6839\u5730\u5740",
        h13(
          "div",
          { className: "lb-row" },
          h13("input", {
            type: "url",
            "aria-label": "Docmost \u7AD9\u70B9",
            autoComplete: "off",
            className: "lb-grow",
            value: site ?? status.origin,
            placeholder: "https://docs.example.com",
            disabled: busy || signed,
            onChange: (e) => {
              setSite(e.target.value);
              notify("");
            }
          }),
          !signed && button("\u4FDD\u5B58\u7AD9\u70B9", () => change("site"), "", { disabled: busy || !edited || !site?.trim() })
        )
      ),
      small(signed ? "\u5982\u9700\u5207\u6362\u7AD9\u70B9\uFF0C\u8BF7\u5148\u65AD\u5F00\u5F53\u524D\u767B\u5F55\u3002" : "\u4EC5\u586B\u5199 HTTPS \u6839\u5730\u5740\uFF0C\u4E0D\u542B\u6587\u6863\u8DEF\u5F84\u3002\u767B\u5F55\u524D\u8BF7\u6838\u5BF9\u7AD9\u70B9\u3002"),
      message && h13("small", { role: "status", className: "lb-accent" }, message)
    ),
    status?.origin && !edited && (status.installed || signed) && h13(
      "form",
      {
        key: status.origin,
        className: "lb-stack",
        ref: form,
        onSubmit: (e) => {
          e.preventDefault();
          void change(signed ? "disconnect" : "connect");
        },
        autoComplete: "off"
      },
      !signed && h13("input", { type: "email", name: "email", placeholder: "Docmost \u767B\u5F55\u90AE\u7BB1", "aria-label": "Docmost \u767B\u5F55\u90AE\u7BB1", required: true, disabled: busy }),
      !signed && h13("input", { type: "password", name: "password", placeholder: "Docmost \u5BC6\u7801", "aria-label": "Docmost \u5BC6\u7801", autoComplete: "off", required: true, disabled: busy }),
      !signed && status.canRemember && h13(
        "label",
        { className: "lb-row", style: { flexDirection: "row", cursor: "pointer" } },
        h13("input", { type: "checkbox", name: "remember", disabled: busy, style: { width: 16, height: 16, padding: 0 } }),
        "\u5728\u8FD9\u53F0 Mac \u4E0A\u8BB0\u4F4F\u767B\u5F55"
      ),
      status.needsLogin ? small("\u8BF7\u5148\u5FD8\u8BB0\u5DF2\u5931\u6548\u7684\u767B\u5F55\uFF0C\u518D\u4F7F\u7528\u65B0\u5BC6\u7801\u8FDE\u63A5\u3002") : status.remembered ? small("\u5DF2\u4FDD\u5B58\u5230 macOS \u94A5\u5319\u4E32\u3002\u4E3B\u673A\u91CD\u542F\u540E\uFF0C\u6253\u5F00\u6B64\u9762\u677F\u6216\u6267\u884C\u300C\u521B\u5EFA\u9700\u6C42\u300D\u4F1A\u81EA\u52A8\u8FDE\u63A5\u3002") : !signed && status.canRemember ? small("\u52FE\u9009\u540E\u5C06\u90AE\u7BB1\u548C\u5BC6\u7801\u4FDD\u5B58\u5230 macOS \u94A5\u5319\u4E32\uFF0C\u91CD\u542F\u540E\u53EF\u81EA\u52A8\u8FDE\u63A5\u3002\u672A\u52FE\u9009\u65F6\u53EA\u5728\u672C\u6B21\u4E3B\u673A\u8FD0\u884C\u671F\u95F4\u6709\u6548\u3002") : small("\u672C\u6B21\u8FDE\u63A5\u53EF\u8DE8\u9875\u9762\u5237\u65B0\u4F7F\u7528\uFF0C\u4E3B\u673A\u91CD\u542F\u540E\u9700\u91CD\u65B0\u767B\u5F55\u3002"),
      small("\u672C\u673A Flowx \u5171\u7528\u6B64\u53EA\u8BFB\u8FDE\u63A5\u3002\u8BF7\u4EC5\u8FD0\u884C\u53EF\u4FE1\u5DE5\u4F5C\u6D41\uFF0C\u6B63\u6587\u4F1A\u4FDD\u5B58\u5728\u9700\u6C42\u5E93\u548C\u8FD0\u884C\u8BB0\u5F55\u4E2D\u3002"),
      status.remembered && !status.connected && !status.needsLogin && status.installed && h13("button", {
        type: "button",
        disabled: busy,
        className: "lb-primary",
        onClick: () => change("restore")
      }, busy ? "\u6B63\u5728\u6062\u590D\u767B\u5F55\u2026" : "\u91CD\u65B0\u8FDE\u63A5"),
      h13(
        "button",
        { type: "submit", disabled: busy, className: signed ? "" : "lb-primary" },
        status.remembered ? "\u65AD\u5F00\u5E76\u5FD8\u8BB0\u767B\u5F55" : busy ? "\u5904\u7406\u4E2D\u2026" : status.connected ? "\u65AD\u5F00 Docmost" : "\u8FDE\u63A5 Docmost"
      )
    ),
    h13("div", { role: "status", className: "lb-error" }, error),
    small("\u5728 Flowx \u753B\u5E03\u6DFB\u52A0\u300C\u521B\u5EFA\u9700\u6C42\u300D\uFF0C\u7C98\u8D34 Docmost \u9875\u9762\u94FE\u63A5\u5E76\u9009\u62E9\u9879\u76EE\u3002")
  );
}
function Check({ figmaTarget, bridge, project, projectName, close, settings }) {
  const dialog = useRef8(null), lock = useRef8(false);
  const [tab, choose] = useState11(0);
  const [refresh, bump] = useState11(0);
  const [checking, pending] = useState11(true);
  const [data, setData] = useState11(null);
  const [models, setModels] = useState11(null);
  const [tools, setTools] = useState11(null);
  const [busy, setBusy] = useState11(false);
  const [error, fail] = useState11("");
  useEffect9(() => {
    dialog.current.showModal();
  }, []);
  useEffect9(() => {
    const ctrl = new AbortController();
    const { signal } = ctrl;
    const query = project ? { project } : {};
    pending(true);
    fail("");
    const toolsRequest = api("environment/tools", query).then((v) => {
      if (!signal.aborted) setTools(v);
    }).catch(() => {
      if (!signal.aborted) setTools({ error: true });
    });
    const modelRequest = api("environment", query).then(async (v) => {
      if (signal.aborted) return;
      setData(v);
      const info = await catalog(v.agent, signal);
      if (!signal.aborted) setModels(info);
    }).catch(() => {
      if (!signal.aborted) {
        setData(null);
        fail("\u65E0\u6CD5\u8BFB\u53D6\u73AF\u5883\u4FE1\u606F\uFF0C\u8BF7\u91CD\u65B0\u68C0\u6D4B\u3002");
      }
    });
    Promise.allSettled([toolsRequest, modelRequest]).then(() => {
      if (!signal.aborted) pending(false);
    });
    return () => ctrl.abort();
  }, [project, refresh]);
  useEffect9(() => {
    if (!data?.testing) return;
    let live = true, timer;
    async function sync() {
      try {
        const state = await api("environment", project ? { project } : {});
        if (!live) return;
        setData(state);
        if (state.testing) timer = setTimeout(sync, 1800);
      } catch {
        if (live) {
          setData((old) => old && { ...old, testing: false });
          fail("\u65E0\u6CD5\u8BFB\u53D6\u6D4B\u8BD5\u8FDB\u5EA6\uFF0C\u8BF7\u91CD\u65B0\u68C0\u6D4B\u3002");
        }
      }
    }
    timer = setTimeout(sync, 1800);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [data?.testing, project, refresh]);
  async function test() {
    if (lock.current || !models?.count || models.issue) return;
    lock.current = true;
    setBusy(true);
    fail("");
    try {
      const last = await post("environment/test", { confirm: true, model: models.model });
      setData((prev) => ({ ...prev, last }));
    } catch (e) {
      fail(e.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return h13(
    "dialog",
    { ref: dialog, className: "ws-check", onCancel: close, "aria-label": "\u73AF\u5883\u68C0\u67E5" },
    h13(
      "div",
      { className: "lb-row" },
      h13("h2", { className: "lb-grow" }, "\u73AF\u5883\u68C0\u67E5"),
      button(checking ? "\u68C0\u6D4B\u4E2D\u2026" : "\u91CD\u65B0\u68C0\u6D4B", () => bump((v) => v + 1), "", { disabled: busy || checking }),
      button("\u5173\u95ED", close, "lb-quiet")
    ),
    h13("div", { className: "ws-check-tabs" }, ["Agent \u4E0E\u6A21\u578B", "\u5DE5\u7A0B\u5DE5\u5177\u94FE", "Figma \u91C7\u96C6", "Docmost", "\u9879\u76EE\u6280\u80FD"].map((name, i) => button(name, () => choose(i), "", { key: name, "aria-pressed": tab === i }))),
    h13(
      "div",
      { className: "ws-check-body lb-stack", key: tab },
      tab === 4 ? h13(SkillPanel, { refresh, project, projectName }) : tab === 3 ? h13(DocmostPanel, { refresh }) : tab === 2 ? h13(FigmaCapture, { figmaTarget, bridge, project, projectName, refresh }) : tab === 1 ? h13(Tools, { tools, settings }) : data ? h13(AgentPanel, { data, models, busy, onTest: test, error, checking }) : small(error || "\u6B63\u5728\u68C0\u6D4B Flowx \u670D\u52A1\u2026")
    )
  );
}

// client.modules/import-project.js
import { createElement as h15, useEffect as useEffect11, useRef as useRef10, useState as useState13 } from "react";

// client.modules/projects.js
import { createElement as h14, useEffect as useEffect10, useState as useState12, useRef as useRef9 } from "react";
var fields = [
  ["platform", "\u9879\u76EE\u7C7B\u578B", "\u4F8B\u5982 iOS\u3001Android\u3001Web", 80],
  ["stack", "\u8BED\u8A00\u4E0E\u6846\u67B6", "Swift \xB7 UIKit", 160],
  ["repository", "Git \u4ED3\u5E93", "\u4E0D\u542B\u8BBF\u95EE\u51ED\u636E\u7684\u4ED3\u5E93\u5730\u5740", 512],
  ["components", "\u7EC4\u4EF6\u5E93\u76EE\u5F55", "Sources/Components", 512],
  ["assets", "\u8D44\u6E90\u76EE\u5F55", "Assets.xcassets", 512],
  ["conventions", "\u5F00\u53D1\u89C4\u8303", "\u5DE5\u7A0B\u5185\u7684\u89C4\u8303\u8DEF\u5F84\u6216\u7EA6\u675F\uFF0C\u968F\u4EFB\u52A1\u5FEB\u7167\u53D1\u9001\u7ED9 Agent", 4e3],
  ["build", "\u6784\u5EFA\u548C\u6D4B\u8BD5\u6B65\u9AA4", "\u4F9B\u6784\u5EFA Agent \u6267\u884C\uFF0C\u4EC5\u586B\u5199\u5141\u8BB8\u5728\u672C\u673A\u5DE5\u7A0B\u4E2D\u8FD0\u884C\u7684\u547D\u4EE4\u548C\u76EE\u6807", 1500]
];
function ProfileFields({ profile, change, disabled = false }) {
  return h14("div", { className: "ws-fields" }, fields.map(([key, title, placeholder, maxLength]) => h14("label", { key, className: maxLength > 500 ? "ws-wide" : "" }, title, h14(maxLength > 1e3 ? "textarea" : "input", {
    placeholder,
    maxLength,
    disabled,
    value: profile[key],
    onChange: (e) => change({ ...profile, [key]: e.target.value })
  }))));
}
var option2 = (v, label2) => h14("option", { key: v, value: v }, label2);
function ProjectSettings({ project, api: api2, post: post2, close, saved, jump }) {
  const dialog = useRef9();
  const [data, setData] = useState12(null);
  const [form, setForm] = useState12(null);
  const [tab, change] = useState12("\u57FA\u672C\u4FE1\u606F");
  const [error, setError] = useState12("");
  const [busy, setBusy] = useState12(false);
  const [dirty, setDirty] = useState12(false);
  useEffect10(() => {
    dialog.current.showModal();
    let live = true;
    api2("project/settings", { project }).then((result) => {
      if (!live) return;
      const { cwd, ...config } = result.config;
      setForm(config);
      setData(result);
    }).catch((e) => {
      if (live) setError(e.message);
    });
    return () => {
      live = false;
    };
  }, [project]);
  const canLeave = () => !busy && (!dirty || window.confirm("\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u7684\u9879\u76EE\u8BBE\u7F6E\uFF1F"));
  const cancel = () => {
    if (canLeave()) close();
  };
  const update = (patch) => {
    setDirty(true);
    setForm((old) => ({ ...old, ...patch }));
  };
  async function save() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      saved(await post2("project/settings", form));
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }
  function panel() {
    const agent = data.agents.find((a) => a.id === form.agentProject);
    if (tab === "\u6700\u8FD1\u6267\u884C") return h14(
      "div",
      { className: "lb-stack" },
      data.recent.length === 0 && h14("small", null, "\u9879\u76EE\u8FD8\u6CA1\u6709\u5DE5\u4F5C\u6D41\u6267\u884C\u8BB0\u5F55\u3002"),
      data.recent.map((r) => h14(
        "div",
        { key: r.runId, className: "lb-row lb-wrap lb-rule" },
        h14("div", { className: "lb-grow" }, h14("strong", null, r.title + " \xB7 r" + r.revision), h14(
          "p",
          null,
          h14("small", null, (r.kind === "chain" ? "\u9700\u6C42\u5230 UI \u5B9E\u65BD" : data.actions[r.kind]) + " \xB7 " + new Date(r.created).toLocaleString())
        )),
        button("\u67E5\u770B\u8BB0\u5F55", () => {
          if (canLeave()) jump(r);
        })
      ))
    );
    return h14(
      "div",
      { className: "lb-stack" },
      h14("label", null, "\u9879\u76EE\u540D\u79F0", h14("input", { value: form.name, maxLength: 64, onChange: (e) => update({ name: e.target.value }) })),
      h14("label", null, "\u9ED8\u8BA4 Agent \u5DE5\u7A0B", h14(
        "select",
        { value: form.agentProject, onChange: (e) => update({ agentProject: e.target.value }) },
        option2("", "\u6682\u4E0D\u7ED1\u5B9A"),
        form.agentProject && !agent && option2(form.agentProject, "\u5DE5\u7A0B\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9"),
        data.agents.map((a) => option2(a.id, a.name + " \xB7 " + a.cwd))
      )),
      h14("small", null, agent ? "\u672C\u9879\u76EE\u65B0\u5EFA\u7684\u7814\u53D1\u4EFB\u52A1\u5C06\u4F7F\u7528 " + agent.cwd : "\u5728 Flowx \u7684 Agent \u9875\u6DFB\u52A0\u672C\u5730\u5DE5\u7A0B\u540E\u53EF\u7ED1\u5B9A\u3002\u5BBF\u4E3B\u5DE5\u7A0B\u4E0D\u53EF\u9009\u62E9\u3002"),
      h14(ProfileFields, { profile: form.profile, change: (profile) => update({ profile }) }),
      Object.entries(form.bindings).filter(([, b]) => !data.flows.some((f) => f.id === b.id && f.revision === b.revision)).map(([kind2]) => h14(
        "div",
        { key: kind2, className: "lb-row lb-wrap" },
        h14("small", { className: "lb-grow" }, data.actions[kind2] + " \u7684\u539F\u753B\u5E03\u5DF2\u53D8\u66F4\uFF0C\u4FDD\u5B58\u524D\u8BF7\u89E3\u9664\u5931\u6548\u7ED1\u5B9A\u3002"),
        button("\u89E3\u9664\u5931\u6548\u7ED1\u5B9A", () => {
          const bindings = { ...form.bindings };
          delete bindings[kind2];
          update({ bindings });
        })
      ))
    );
  }
  return h14(
    "dialog",
    { ref: dialog, "aria-label": "\u9879\u76EE\u8BBE\u7F6E", className: "ws-settings", onCancel: (e) => {
      e.preventDefault();
      cancel();
    } },
    h14(
      "div",
      { className: "lb-stack" },
      h14("div", { className: "lb-row" }, h14("h2", { className: "lb-grow" }, "\u9879\u76EE\u8BBE\u7F6E"), button("\u5173\u95ED", cancel, "lb-quiet", { disabled: busy })),
      data && h14("div", { className: "ws-stats" }, ["\u9700\u6C42", "\u5DF2\u9009\u94FE\u63A5", "\u7814\u53D1\u4EFB\u52A1", "\u6267\u884C\u6B21\u6570"].map((k, i) => h14("div", { key: k }, h14("strong", null, [data.summary.documents, data.summary.ready, data.summary.tasks, data.summary.runs][i]), h14("small", null, k)))),
      data && h14("div", { className: "lb-row lb-wrap" }, ["\u57FA\u672C\u4FE1\u606F", "\u6700\u8FD1\u6267\u884C"].map((k) => button(k, () => change(k), tab === k ? "lb-primary" : "", { key: k, "aria-pressed": tab === k }))),
      data ? h14("div", { className: "ws-panel-body", key: tab }, panel()) : !error && h14("small", null, "\u6B63\u5728\u8BFB\u53D6\u9879\u76EE\u2026"),
      error && h14("p", { role: "alert", className: "lb-error" }, error),
      data && h14("div", { className: "lb-row" }, h14("small", { className: "lb-grow" }, dirty ? "\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539" : "\u8BBE\u7F6E\u4EC5\u5F71\u54CD\u672C\u9879\u76EE"), button("\u4FDD\u5B58\u8BBE\u7F6E", save, "lb-primary", { disabled: busy || !dirty || !form.name.trim() }))
    )
  );
}

// client.modules/import-project.js
var methods = [["local", "\u672C\u5730\u76EE\u5F55"], ["git", "Git \u4ED3\u5E93"], ["agent", "\u5DF2\u6709 Agent \u5DE5\u7A0B"]];
function suggestedFolder(url) {
  return url.trim().replace(/\/+$/, "").split(/[/:]/).pop().replace(/\.git$/i, "").slice(0, 120);
}
async function bindProject(post2, preview) {
  const { cwd, identity, name, profile } = preview;
  let agentProject = preview.agentId;
  if (!agentProject) {
    const response = await fetch("/api/agent/projects", {
      method: "POST",
      headers: { "content-type": "application/json", "x-flowx-agent": "1" },
      body: JSON.stringify({ cwd }),
      signal: AbortSignal.timeout(3e4)
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.id) throw Error(data?.error?.message || "\u65E0\u6CD5\u6CE8\u518C Agent \u5DE5\u7A0B\uFF0C\u8BF7\u68C0\u67E5\u670D\u52A1\u4E0E\u76EE\u5F55\u6743\u9650");
    agentProject = data.id;
  }
  return post2("project/bind", { cwd, identity, name: name.trim(), profile, agentProject, confirm: true });
}
function ImportProject({ api: api2, post: post2, FilePicker, empty: empty2, close, complete }) {
  const dialog = useRef10(), lock = useRef10(false);
  const [source, select] = useState13("local");
  const [data, setData] = useState13(null);
  const [path2, setPath] = useState13("");
  const [url, setUrl] = useState13("");
  const [parent, setParent] = useState13("");
  const [custom, setCustom] = useState13(null);
  const [agent, setAgent] = useState13("");
  const [picker, browse] = useState13(false);
  const [preview, show] = useState13(null);
  const [busy, setBusy] = useState13(false);
  const [error, fail] = useState13("");
  const folder = custom ?? suggestedFolder(url);
  const local = source === "local", git = source === "git";
  const cwd = local ? path2 : parent;
  const setDirectory = local ? setPath : setParent;
  useEffect11(() => {
    let live = true;
    dialog.current.showModal();
    api2("project/sources").then((v) => {
      if (live) {
        setData(v);
        setAgent(v.agents[0]?.id ?? "");
      }
    }).catch((e) => {
      if (live) fail(e.message);
    });
    return () => {
      live = false;
    };
  }, []);
  const dismiss = () => {
    if (!lock.current && !picker) close();
  };
  function change(id) {
    select(id);
    fail("");
  }
  const disabled = busy || !data?.available || (local ? !path2.trim() : git ? !url.trim() || !parent.trim() || !folder.trim() : !agent);
  const agentInfo = data?.agents.find((a) => a.id === agent);
  async function submit() {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    fail("");
    try {
      if (preview) {
        const result2 = await bindProject(post2, preview);
        await complete(result2);
        return;
      }
      const input = local ? { source, cwd: path2.trim() } : git ? { source, url: url.trim(), parent: parent.trim(), folder: folder.trim(), confirm: true } : { source, agentProject: agent };
      const result = await post2("project/preview", input);
      if (git) setPath(result.cwd);
      show(result);
    } catch (e) {
      fail(e.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  function directoryField() {
    return h15(
      "div",
      null,
      h15("label", { htmlFor: "ws-path" }, local ? "\u672C\u5730\u5DE5\u7A0B\u76EE\u5F55" : "\u514B\u9686\u5230\u54EA\u4E2A\u76EE\u5F55"),
      h15(
        "div",
        { className: "lb-row" },
        h15("input", {
          className: "lb-grow",
          id: "ws-path",
          placeholder: local ? "\u5DE5\u7A0B\u76EE\u5F55\u7EDD\u5BF9\u8DEF\u5F84" : "\u5DF2\u5B58\u5728\u7684\u7236\u76EE\u5F55\u7EDD\u5BF9\u8DEF\u5F84",
          disabled: busy,
          value: cwd,
          maxLength: 4096,
          onChange: (e) => setDirectory(e.target.value)
        }),
        FilePicker && button("\u6D4F\u89C8\u2026", () => browse(true), "", { disabled: busy, "aria-label": "\u9009\u62E9\u6587\u4EF6\u5939" })
      )
    );
  }
  function sourcePanel() {
    return h15(
      "div",
      { className: "lb-stack" },
      h15("div", { className: "ws-methods" }, methods.map(([id, label2]) => button(label2, () => change(id), "", { key: id, disabled: busy, "aria-pressed": source === id }))),
      !data ? h15("small", null, "\u6B63\u5728\u8BFB\u53D6\u4E3B\u673A\u4FE1\u606F\u2026") : !data.available ? h15("p", null, "\u8BF7\u5728 Flowx \u4E2D\u542F\u7528 Agent \u670D\u52A1\u540E\u518D\u5BFC\u5165\uFF0C\u6216\u5148\u521B\u5EFA\u7A7A\u767D\u9879\u76EE\u3002") : local ? h15(
        "div",
        { className: "lb-stack" },
        directoryField(),
        h15("small", null, "\u9009\u62E9 Flowx \u4E3B\u673A\u4E0A\u7684\u9879\u76EE\u6839\u76EE\u5F55\u3002\u53EA\u8BFB\u53D6\u5DE5\u7A0B\u6807\u8BB0\uFF0C\u4E0D\u590D\u5236\u6E90\u7801\u6216\u8FD0\u884C\u811A\u672C\u3002")
      ) : git ? h15(
        "div",
        { className: "lb-stack" },
        h15("label", null, "Git \u4ED3\u5E93\u5730\u5740", h15("input", {
          placeholder: "https://\u2026 \u6216 git@\u2026",
          autoComplete: "off",
          disabled: busy,
          maxLength: 512,
          value: url,
          onChange: (e) => setUrl(e.target.value)
        })),
        directoryField(),
        h15("label", null, "\u65B0\u6587\u4EF6\u5939\u540D\u79F0", h15("input", { disabled: busy, maxLength: 120, value: folder, onChange: (e) => setCustom(e.target.value) })),
        h15("small", null, "\u4F7F\u7528\u4E3B\u673A\u5DF2\u6709\u7684 Git \u51ED\u636E\u514B\u9686\u5230\u65B0\u6587\u4EF6\u5939\uFF0C\u4E0D\u4F1A\u8986\u76D6\u539F\u76EE\u5F55\u3002\u8BF7\u52FF\u8F93\u5165\u4EE4\u724C\u3002\u53D6\u6D88\u540E\u4ECD\u4FDD\u7559\u5DF2\u514B\u9686\u7684\u6587\u4EF6\u3002")
      ) : data.agents.length ? h15(
        "div",
        { className: "lb-stack" },
        h15("label", null, "\u9009\u62E9 Agent \u5DE5\u7A0B", h15(
          "select",
          { value: agent, disabled: busy, onChange: (e) => setAgent(e.target.value) },
          data.agents.map((item) => h15("option", { key: item.id, value: item.id }, item.name + " \xB7 " + item.cwd))
        )),
        h15("small", null, agentInfo?.cwd)
      ) : h15("p", null, "\u8FD8\u6CA1\u6709\u53EF\u5BFC\u5165\u7684 Agent \u5DE5\u7A0B\u3002\u9009\u62E9\u672C\u5730\u76EE\u5F55\u5373\u53EF\u81EA\u52A8\u6CE8\u518C\u5E76\u7ED1\u5B9A\u3002Flowx \u81EA\u8EAB\u4E0D\u5728\u5217\u8868\u5185\u3002")
    );
  }
  function resultPanel() {
    return h15(
      "div",
      { className: "lb-stack" },
      h15(
        "div",
        { className: "ws-source" },
        h15("strong", null, preview.existing ? "\u5DF2\u5173\u8054\u9879\u76EE \xB7 " + preview.existing.name : preview.agentId ? "\u5C06\u590D\u7528\u5DF2\u6709 Agent \u5DE5\u7A0B" : "\u5C06\u81EA\u52A8\u6CE8\u518C\u5E76\u7ED1\u5B9A Agent \u5DE5\u7A0B"),
        h15("div", null, preview.cwd),
        git && h15("small", null, "\u4ED3\u5E93\u5DF2\u514B\u9686\u5230\u4E0A\u9762\u7684\u76EE\u5F55\u3002")
      ),
      preview.existing ? h15("p", null, "\u6B64\u76EE\u5F55\u5DF2\u7ECF\u5BFC\u5165\uFF0C\u73B0\u6709\u9879\u76EE\u8BBE\u7F6E\u3001\u5DE5\u4F5C\u6D41\u548C\u9700\u6C42\u90FD\u4F1A\u4FDD\u7559\u3002") : h15(
        "div",
        { className: "lb-stack" },
        h15("label", null, "\u9879\u76EE\u540D\u79F0", h15("input", { maxLength: 64, disabled: busy, value: preview.name, onChange: (e) => show({ ...preview, name: e.target.value }) })),
        preview.evidence.length > 0 && h15("small", null, "\u8BC6\u522B\u4F9D\u636E \xB7 " + preview.evidence.join("\u3001")),
        preview.warnings.map((msg, i) => h15("small", { key: i }, msg)),
        h15(ProfileFields, { profile: preview.profile, disabled: busy, change: (profile) => show({ ...preview, profile }) }),
        h15("small", null, "\u5DE5\u4F5C\u6D41\u5728 Flowx \u753B\u5E03\u4E2D\u914D\u7F6E\uFF0C\u5BFC\u5165\u65F6\u4E0D\u4F1A\u6267\u884C\u6784\u5EFA\u6B65\u9AA4\u3002")
      )
    );
  }
  const title = preview ? "\u786E\u8BA4\u5DE5\u7A0B\u4FE1\u606F" : "\u5BFC\u5165\u9879\u76EE";
  return h15(
    "dialog",
    { className: "ws-import", ref: dialog, "aria-label": title, onCancel: (e) => {
      e.preventDefault();
      dismiss();
    } },
    h15(
      "div",
      { className: "ws-import-inner" },
      h15("div", { className: "lb-row" }, h15("h2", { className: "lb-grow" }, title), button("\u5173\u95ED", dismiss, "lb-quiet", { disabled: busy })),
      h15("div", { className: "ws-import-body", key: preview ? "result" : "source" }, preview ? resultPanel() : sourcePanel()),
      h15(
        "div",
        { className: "ws-import-message " + (error ? "lb-error" : "lb-muted"), role: error ? "alert" : "status" },
        error || (busy ? preview ? "\u6B63\u5728\u6838\u5BF9\u76EE\u5F55\u5E76\u7ED1\u5B9A\u5DE5\u7A0B\u2026" : git ? "\u6B63\u5728\u514B\u9686\u4ED3\u5E93\u5E76\u8BC6\u522B\u5DE5\u7A0B\uFF0C\u8BF7\u4FDD\u6301\u9875\u9762\u6253\u5F00\u2026" : "\u6B63\u5728\u8BC6\u522B\u5DE5\u7A0B\u2026" : preview ? "\u786E\u8BA4\u540E\u4F1A\u5207\u6362\u5230\u5BF9\u5E94\u9879\u76EE\u3002" : "\u9884\u89C8\u5E76\u6838\u5BF9\u540E\uFF0C\u518D\u5C06\u5DE5\u7A0B\u7ED1\u5B9A\u5230 workshop\u3002")
      ),
      h15(
        "div",
        { className: "lb-row" },
        preview ? button("\u4E0A\u4E00\u6B65", () => {
          if (git) select("local");
          show(null);
          fail("");
        }, "lb-quiet", { disabled: busy }) : button("\u521B\u5EFA\u7A7A\u767D\u9879\u76EE", empty2, "lb-quiet", { disabled: busy }),
        h15("div", { className: "lb-grow" }),
        button(
          preview ? preview.existing ? "\u6253\u5F00\u5DF2\u6709\u9879\u76EE" : "\u786E\u8BA4\u5BFC\u5165\u5E76\u7ED1\u5B9A" : git ? "\u514B\u9686\u5E76\u8BC6\u522B" : "\u8BC6\u522B\u5DE5\u7A0B",
          submit,
          "lb-primary",
          { disabled: preview ? busy || !preview.name.trim() : disabled }
        )
      )
    ),
    picker && h15(FilePicker, { mode: "directory", initial: cwd.trim() || void 0, onClose: (selected) => {
      browse(false);
      if (selected) {
        setDirectory(selected);
        fail("");
      }
    } })
  );
}

// client.js
import { createElement as h21, useEffect as useEffect17, useRef as useRef14, useState as useState19 } from "react";
import { createPortal } from "react-dom";
import { createRoot as createRoot3 } from "react-dom/client";

// client.modules/spec-report.js
import { createElement as h17, useEffect as useEffect13, useState as useState15 } from "react";

// client.modules/design-batches.js
import { createElement as h16, useEffect as useEffect12, useState as useState14 } from "react";
function useBatches({ doc, api: api2, batchId, selectBatch, refresh }, retry = 0) {
  const { project, id, revision } = doc;
  const owner = { project, id, revision };
  const [list2, setList] = useState14(null);
  const [error, setError] = useState14("");
  useEffect12(() => {
    let alive = true, timer;
    async function update() {
      try {
        const data = await api2("design/list", owner);
        if (!alive) return;
        setList((old) => old?.length === data.length && old.every((v, i) => v.batchId === data[i].batchId) ? old : data);
        setError("");
        if (data.length) selectBatch((current) => data.some((v) => v.batchId === current) ? current : data[0].batchId);
      } catch (e) {
        if (alive) setError(e.message);
      }
      if (alive) timer = setTimeout(update, 8e3);
    }
    void update();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [project, id, revision, refresh, retry]);
  return { owner, list: list2, error, batchId: list2?.find((v) => v.batchId === batchId)?.batchId || list2?.[0]?.batchId };
}
function BatchPicker({ list: list2, batchId, selectBatch, disabled }) {
  if (list2.length < 2) return null;
  return h16(
    "select",
    {
      "aria-label": "\u8BBE\u8BA1\u7248\u672C",
      value: batchId,
      disabled,
      style: { maxWidth: "100%" },
      onChange: (e) => selectBatch(e.target.value)
    },
    list2.map((v, index2) => h16(
      "option",
      { key: v.batchId, value: v.batchId },
      "v" + v.version + (index2 ? "" : " \xB7 \u6700\u65B0") + " \xB7 " + (v.rootId || "\u591A\u9009") + " \xB7 " + new Date(v.created).toLocaleString("zh-CN")
    ))
  );
}

// client.modules/spec-report.js
var row3 = (...children) => h17("div", { className: "lb-row lb-wrap" }, ...children);
var note = (value) => h17("small", null, value);
function download(name, data) {
  const link = document.createElement("a");
  link.download = name;
  link.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1e3);
}
function Report({ api: api2, owner, batchId }) {
  const [state, setState] = useState15(null);
  const [report, setReport] = useState15(null);
  const [loading, setLoading] = useState15(false);
  const [error, fail] = useState15("");
  useEffect13(() => {
    let alive = true, timer;
    async function refresh() {
      let data;
      try {
        data = await api2("spec/status", { ...owner, batchId });
        if (alive) setState(data);
      } catch {
        if (alive) setState({ offline: true });
      }
      if (alive) timer = setTimeout(refresh, data?.progress ? 1400 : 6e3);
    }
    void refresh();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [batchId, owner.project, owner.id, owner.revision]);
  const { latest, progress } = state || {};
  const current = report && report.id === latest?.uiSpecId ? report.data : null;
  async function open() {
    fail("");
    setLoading(true);
    try {
      const data = await api2("spec/report", { ...owner, batchId, uiSpecId: latest.uiSpecId });
      setReport({ id: latest.uiSpecId, data });
    } catch (e) {
      fail(e.message);
    } finally {
      setLoading(false);
    }
  }
  const label2 = state?.offline ? "\u65E0\u6CD5\u8BFB\u53D6\u8FDB\u5EA6" : progress ? progress.finished + "/" + progress.total + " \xB7 " + progress.phase : latest ? "" : state ? "\u5C1A\u672A\u751F\u6210" : "\u8BFB\u53D6\u4E2D\u2026";
  return h17(
    "div",
    { className: "lb-stack" },
    label2 && note(label2),
    h17(
      "div",
      { className: "lb-stack", style: { maxHeight: "45vh", overflow: "auto", scrollbarGutter: "stable" } },
      progress && h17("div", { role: "status" }, "\u53EA\u8BFB\u5206\u6790\u4E2D \xB7 " + progress.phase),
      state && !state.offline && !latest && !progress && note("\u5728 Flowx \u5C06\u300C\u751F\u6210 UI Spec\u300D\u63A5\u5230\u300C\u91C7\u96C6\u8BBE\u8BA1\u7A3F\u300D\u540E\u3002\u5355\u72EC\u8FD0\u884C\u53EF\u7C98\u8D34\u5E26\u53CC\u5F15\u53F7\u7684\u91C7\u96C6\u8FD0\u884C ID\u3002"),
      latest && row3(
        note((progress ? "\u4E0A\u6B21\u7ED3\u679C \xB7 " : "") + latest.summary),
        !current ? button(loading ? "\u8BFB\u53D6\u4E2D\u2026" : "\u67E5\u770B\u89C4\u683C", open, "", { disabled: loading }) : button(current.rawHandoff ? "\u4E0B\u8F7D\u56FE\u5C42\u4EA4\u63A5\u8BB0\u5F55" : "\u4E0B\u8F7D\u5B8C\u6574 UI Spec", () => download("workshop-ui-spec-" + latest.uiSpecId.slice(0, 12) + ".json", current))
      ),
      error && h17("small", { className: "lb-error" }, error),
      current && h17(
        "div",
        { className: "lb-stack" },
        !!current.source.reviews.length && h17(
          "details",
          null,
          h17("summary", null, "\u5F85\u590D\u6838 \xB7 " + current.source.reviews.length),
          h17("ul", null, current.source.reviews.map((text4, i) => h17("li", { key: i }, text4)))
        ),
        !!current.resources?.length && h17(
          "details",
          null,
          h17("summary", null, "\u5173\u8054\u5207\u56FE \xB7 " + current.resources.length),
          current.resources.map((a) => h17("p", { key: a.assetId }, a.name + " \xB7 " + a.uses.length + " \u5904 \xB7 2\xD7 / 3\xD7"))
        ),
        current.source.specs.map((spec, i) => h17(
          "section",
          { key: i },
          h17("h3", null, spec.title),
          h17("p", null, spec.shared),
          spec.pages.map((page, j) => h17(
            "details",
            { key: j },
            h17("summary", null, page.title + " \xB7 " + Object.keys(page.states).length + " \u4E2A\u72B6\u6001"),
            h17("p", null, page.layout),
            Object.entries(page.states).map(([id, text4]) => {
              const frame = current.source.frames.find((f) => f.id === id);
              return h17("p", { key: id }, h17("b", null, (frame?.name || id) + " \xB7 " + (frame?.nodeId || id)), h17("br"), text4);
            }),
            page.uncertainties.map((text4, k) => h17("p", { key: k }, "\u5F85\u786E\u8BA4 \xB7 " + text4))
          ))
        ))
      )
    )
  );
}
function BatchReport(props) {
  const { owner, batchId, list: list2, error } = useBatches(props);
  if (error) return h17("p", { role: "alert", className: "lb-error" }, error);
  if (!list2) return note("\u6B63\u5728\u8BFB\u53D6\u8BBE\u8BA1\u6279\u6B21\u2026");
  if (!list2.length) return note("\u5F53\u524D\u9700\u6C42\u7248\u672C\u5C1A\u65E0\u8BBE\u8BA1\u7A3F\u3002");
  return h17(
    "div",
    { className: "lb-stack" },
    h17(BatchPicker, { list: list2, batchId, selectBatch: props.selectBatch }),
    h17(Report, { key: batchId, owner, batchId, api: props.api })
  );
}
function SpecPanel(props) {
  const [open, setOpen] = useState15(false);
  const { project, id, revision } = props.doc;
  return h17(
    "details",
    { className: "lb-panel", onToggle: (event) => setOpen(event.currentTarget.open) },
    h17("summary", null, "UI Spec \xB7 \u67E5\u770B\u4E0E\u4E0B\u8F7D"),
    open && h17(BatchReport, { ...props, key: project + "/" + id + "/" + revision })
  );
}

// client.modules/style.js
var style = `
.lb {
  --paper:var(--fx-card,white);
  --muted:var(--fx-muted, #717580);
  --line:var(--fx-border, #e2e5ea);
  --accent:var(--fx-accent,#137465);
  --button-ink:var(--fx-on-accent,white);
  --soft:color-mix(in srgb,var(--accent) 9%,var(--paper));
  --surface:color-mix(in srgb,var(--fx-ink) 3%,var(--paper));
  color:var(--fx-ink);background:var(--paper);
  flex:1;min-height:0;min-width:0;display:flex;flex-direction:column;
  overflow:auto;container-type:inline-size;
  font-size:14px;line-height:1.6;
}
@supports (color: light-dark(white,black)){
  .lb{--accent:light-dark(#137465,#63d6be);--button-ink:light-dark(white,#122722)}
}
.lb *{box-sizing:border-box}
.lb :is(h1,h2,h3,p,pre){margin:0}
.lb :is(input,button,select,textarea){font:inherit;color:inherit;background:var(--paper);border:1px solid var(--line);padding:7px 12px;border-radius:8px;min-width:0}
.lb :is(input,select,textarea,button,summary):focus:not(:focus-visible){outline:none}
.lb :is(button,summary,a):focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.lb :is(input,textarea){cursor:text}
.lb summary{cursor:default}
.lb :is(button,select){cursor:default;white-space:nowrap;font-weight:500;font-size:13px}
.lb button:hover{background:var(--soft);color:var(--accent)}
.lb button:disabled{opacity:.52;cursor:default}
.lb button.lb-primary{background:var(--accent);color:var(--button-ink);border-color:transparent}
.lb button.lb-primary:hover{filter:brightness(1.07)}
.lb .lb-quiet,.lb .lb-tab{border-color:transparent;background:transparent}
.lb .lb-row,.lb header,.lb nav{display:flex;align-items:center;gap:10px;min-width:0}
.lb .lb-wrap{flex-wrap:wrap}
.lb .lb-grow{flex:1;min-width:0}
.lb .lb-truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lb .lb-stack{display:flex;flex-direction:column;gap:16px;min-width:0}
.lb header{padding:14px 24px;border-bottom:1px solid var(--line);flex-wrap:wrap}
.lb header strong{font-size:17px;letter-spacing:.03em}
.lb header select{max-width:min(240px,50cqw)}
.lb .lb-logo{display:grid;place-items:center;width:32px;height:32px;background:var(--accent);border-radius:9px;color:var(--paper)}
.lb .lb-logo svg{width:23px}
.lb .lb-muted,.lb small{font-size:12px;color:var(--muted)}
.lb summary{cursor:pointer;font-size:13px;color:var(--accent);padding-block:6px}
.lb details[open] summary{margin-bottom:5px}
.lb input[type=checkbox]{accent-color:var(--accent)}
.lb .lb-panel{min-width:0}
.lb .lb-stack>*{min-width:0}
.lb .lb-title nav{flex-wrap:wrap;row-gap:0}
.lb .lb-title nav button{padding-block:9px}
.lb a,.lb .lb-accent{color:var(--accent)}
.lb .lb-status{font-size:12px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:33cqw}
.lb .lb-grid{display:grid;grid-template-columns:minmax(0,1fr);min-height:0;flex:1}
.lb.lb-side{height:100%;background:transparent;padding:16px 12px 12px;gap:12px;overflow:hidden}
.lb.lb-side h3{font-size:15px;white-space:nowrap}
.lb.lb-side h3 small{margin-left:7px;font-weight:500}
.lb.lb-side .lb-primary{padding:6px 10px}
.lb .lb-list{overflow:auto;min-height:0;flex:1;scrollbar-gutter:stable;overscroll-behavior:contain}
.lb .ws-group+.ws-group{margin-top:5px}
.lb .ws-folder,.lb .ws-folder-name{display:flex;align-items:center;min-width:0}
.lb .ws-folder button{background:transparent;border:0;padding:0;height:34px}
.lb .ws-folder .ws-project{flex:1;text-align:left;font-size:14px;font-weight:600}
.lb .ws-folder-name{gap:7px}
.lb .ws-folder-name svg,.lb .ws-folder-name small{flex:none}
.lb .ws-folder-name small{font-size:11px;font-variant-numeric:tabular-nums}
.lb .ws-folder.is-current .ws-project{color:var(--accent)}
.lb .ws-folder :is(.ws-toggle,.ws-add){display:grid;place-items:center;width:25px;flex:none;color:var(--muted)}
.lb .ws-folder :is(.ws-toggle,.ws-add):hover{background:var(--soft);color:var(--accent)}
.lb .ws-children{margin:2px 0 8px 12px;border-left:1px solid var(--line);padding-left:8px}
.lb .ws-children>small{display:block;padding:6px 10px}
.lb .lb-doc{display:block;text-align:left;width:100%;padding:7px 10px;margin-bottom:2px;background:transparent;border:0}
.lb .lb-doc[aria-current=true]{color:var(--accent);background:var(--soft);font-weight:600}
.lb .lb-doc .lb-truncate{display:block}
.lb .lb-doc small{font-weight:400;font-size:11px;margin-top:2px}
.lb .ws-current-project{font-size:14px;font-weight:500;max-width:min(250px,42cqw)}
.lb .ws-current-project::before{content:'/';color:var(--muted);margin-inline:3px 12px}
.lb .lb-desk{display:flex;flex-direction:column;min-height:0;min-width:0}
.lb .lb-title{padding:26px clamp(18px,3cqw,44px) 0}
.lb .lb-refresh{min-inline-size:106px}
.lb .lb-refresh span{justify-content:center;display:flex;align-items:center;gap:6px}
.lb .lb-refresh svg{width:16px;height:16px}
.lb .lb-refresh[aria-busy=true]{opacity:1}
@media(prefers-reduced-motion:no-preference){
 .lb .lb-refresh[aria-busy=true] svg{animation:lb-refresh-spin 1s linear infinite}
 @keyframes lb-refresh-spin{to{transform:rotate(360deg)}}
}
.lb .lb-refresh-info{display:flex;align-items:center;gap:8px;height:26px;color:var(--muted);font-size:12px}
.lb .lb-refresh-info [data-kind]{font-size:13px;color:var(--accent);font-variant-numeric:tabular-nums}
.lb .lb-refresh-info [data-kind=failed]{color:var(--fx-danger, var(--fx-ink))}
@supports (color:light-dark(black,white)){
 .lb .lb-refresh-info [data-kind=failed]{color:light-dark(#ae3c24,#ffab94)}
}
.lb .lb-refresh-info [data-kind=updated] b{background:var(--soft);padding:2px 6px;border-radius:4px}
.lb .lb-refresh-info>button{padding:0 4px;flex:none;color:var(--fx-ink);text-decoration:underline}
.lb .lb-refresh-info dialog{color:var(--fx-ink);font-size:14px}
.lb h1{font-size:23px;font-weight:650;letter-spacing:-.02em;line-height:1.4;overflow-wrap:anywhere}
.lb h2{font-size:18px}
.lb h3{font-size:14px}
.lb nav{border-bottom:1px solid var(--line);margin-top:12px;gap:22px;overflow-x:auto}
.lb .lb-tab{border-radius:0;color:var(--muted);padding:12px 0;border-bottom:2px solid transparent}
.lb .lb-tab[aria-pressed=true]{border-bottom-color:var(--accent);color:var(--accent);font-weight:600}
.lb .lb-body{flex:1;min-height:0;overflow:auto;scrollbar-gutter:stable;padding:24px clamp(18px,3cqw,44px)}
.lb .lb-reader{min-width:0;width:100%;max-width:1100px;margin-inline:auto}
.lb .lb-targets{margin-bottom:16px;color:var(--muted)}
.lb .lb-targets .lb-panel{margin-top:10px;color:var(--fx-ink)}
.lb pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;line-height:1.95;user-select:text}
.lb code{font-size:12px;overflow-wrap:anywhere;white-space:pre-wrap;user-select:all}
.lb .lb-panel{padding:18px;border:1px solid var(--line);border-radius:12px;overflow-wrap:anywhere}
.lb .lb-panel p{font-size:13px}
.lb .lb-rule{border-top:1px solid var(--line);padding-top:14px}
.lb .lb-chip{border-radius:5px;color:var(--accent);background:var(--soft);padding:3px 8px;font-size:12px}
.lb .lb-empty{margin:auto;max-width:580px;padding:36px 24px;text-align:center;align-items:center;gap:18px}
.lb .lb-empty p{max-width:405px;color:var(--muted);line-height:1.85}
.lb .lb-empty h1{font-size:26px}
.lb .lb-empty svg{width:207px;max-width:100%}
.lb .lb-empty button{padding:9px 19px}
.lb .lb-empty .lb-row{justify-content:center}
.lb textarea{width:100%;resize:vertical;min-height:200px;line-height:1.85;user-select:text}
.lb .lb-writing{height:100%;min-height:180px}
.lb .lb-draft{flex:1;min-height:80px;resize:none}
.lb .lb-article{min-width:0;line-height:1.85;overflow-wrap:anywhere;user-select:text}
.lb .lb-article p{white-space:pre-wrap;margin-bottom:12px}
.lb .lb-article h2,.lb .lb-article h3{margin:18px 0 6px}
.lb .lb-article>:first-child{margin-top:0}
.lb .lb-error{color:light-dark(#ae3c24,#ffab94);overflow-wrap:anywhere}
.lb dialog{width:min(600px,92%);max-height:88vh;overflow:auto;background:var(--paper);color:inherit;border:1px solid var(--line);border-radius:16px;box-shadow:0 18px 70px #0002;padding:24px}
.lb dialog.ws-check[open]{display:flex;flex-direction:column;width:min(680px,94%);height:min(760px,90vh);max-height:90vh;overflow:hidden;padding:18px 22px;gap:12px}
.lb .ws-check-body{min-height:0;overflow:auto;scrollbar-gutter:stable;gap:8px;padding:2px 6px 6px 2px}
.lb .ws-check-tabs{display:flex;gap:4px;background:var(--surface);border-radius:10px;padding:4px;flex-wrap:wrap}
.lb .ws-check-tabs button{flex:1;border:0;background:transparent;color:var(--muted);padding:7px}
.lb .ws-check-tabs button[aria-pressed=true]{background:var(--paper);color:var(--accent);box-shadow:0 1px 4px #0001}
.lb .ws-check-body .lb-stack{gap:12px}
.lb .ws-probe{border:1px solid var(--line);border-radius:12px;padding:13px 16px;overflow-wrap:anywhere;font-size:13px}
.lb .ws-probe>.lb-row{margin-bottom:6px}
.lb .ws-skill-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:12px}
.lb .ws-skill-field{min-width:0;gap:5px;display:flex;flex-direction:column}
.lb .ws-skill-field select,.lb .ws-docmost input{min-width:0;max-width:100%;text-overflow:ellipsis}
.lb .ws-skills pre{max-height:180px;overflow:auto;user-select:text}
.lb .ws-skills details>div{padding-block:4px}
.lb .ws-docmost{margin-block:10px}
.lb .ws-docmost a{color:var(--accent)}
.lb .ws-fact{display:grid;grid-template-columns:minmax(85px,25%) 1fr;align-items:baseline;gap:8px;padding-block:5px}
.lb .ws-fact span:first-child{color:var(--muted)}
.lb .ws-fact span:last-child{text-align:right}
.lb .ws-result{background:var(--soft);padding:9px 12px;border-radius:8px;margin:7px 0}
.lb .ws-probe pre{font-size:12px;white-space:pre-wrap;padding:8px;background:var(--surface);user-select:all}
.lb .ws-check .ws-warn{color:light-dark(#95500c,#ffc785)}
@container(max-width:480px){.lb dialog.ws-check[open]{padding:12px}.lb .ws-check-tabs button{font-size:12px}.lb .ws-probe{padding:10px}}
.lb .ws-install{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:12px;background:var(--soft);font-size:13px;overflow-wrap:anywhere}
.lb .ws-install ol{margin:0;padding-left:1.5em}
.lb .ws-install li+li{margin-top:4px}
.lb .ws-install input{font-size:12px;flex-basis:160px}
.lb .ws-install code{user-select:all}
.lb .ws-install .ws-test-link{width:100%;min-width:0;flex:0 0 auto;box-sizing:border-box}
.lb .ws-install progress{width:100%;height:6px;accent-color:var(--accent)}
.lb .ws-browser-step{display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid var(--line);min-width:0}
.lb .ws-install summary{padding:0}
.lb dialog::backdrop{background:#11182055}
.lb dialog label{display:flex;flex-direction:column;gap:6px;font-weight:500}
.lb dialog label input{font-weight:400}
.lb .lb-change{padding:4px 10px;white-space:pre-wrap;overflow-wrap:anywhere}
.lb .lb-plus{background:var(--soft);color:var(--accent)}
.lb .lb-minus{background:light-dark(#fff1ef,#472522);color:light-dark(#a43c2f,#ffbcb5)}
.lb .lb-state{padding:9px 16px;min-height:42px;background:var(--surface);border-top:1px solid var(--line);font-size:12px;overflow-anchor:none}
.lb .lb-state button{padding:0 8px}

@container(max-width:680px){
 .lb header{padding:12px;gap:6px}
 .lb header strong{font-size:15px}
 .lb .lb-title{padding-top:14px}
 .lb .lb-title .lb-row{flex-wrap:wrap}
 .lb .lb-title .lb-row:has(.lb-refresh) h1{flex-basis:100%}
 .lb .lb-title .lb-row:has(.lb-refresh){gap:6px}
 .lb .lb-title .lb-row:has(.lb-refresh) :is(button,select){padding-inline:7px}
 .lb nav{gap:12px}
 .lb .lb-empty{padding:20px 14px}
 .lb .lb-empty h1{font-size:21px}
}
`;
var automationStyle = `
.lb .ws-settings{width:min(680px,94%);padding:22px}
.lb .ws-stats,.lb .ws-fields,.lb .ws-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.lb .ws-stats{grid-template-columns:repeat(4,minmax(0,1fr));background:var(--soft);border-radius:12px;padding:12px 14px}
.lb .ws-stats strong,.lb .ws-stats small{display:block}
.lb .ws-stats strong{font-size:20px;font-weight:600}
.lb .ws-panel-body{height:clamp(140px,calc(88vh - 295px),490px);overflow:auto;scrollbar-gutter:stable;padding:4px 8px 8px 4px;overflow-wrap:anywhere}
.lb .ws-panel-body textarea{min-height:108px;font-weight:400}
.lb .ws-wide{grid-column:1/-1}
.lb .ws-card{gap:10px;padding-bottom:10px}
.lb .ws-card>.lb-row{margin-top:auto}
.lb .ws-latest{height:24px;font-size:12px;color:var(--accent)}
.lb .ws-latest button{font-size:12px;padding:1px 0;color:var(--accent)}
.lb .ws-error{position:sticky;top:0;padding:8px;background:var(--paper);border:1px solid var(--line);border-radius:8px;z-index:1}
.lb .ws-flow .ws-history>.lb-row:empty{display:none}
.lb .ws-card small{display:block;overflow-wrap:anywhere}
.lb .ws-flow :is(select,input){max-width:100%}
.lb .ws-flow .lb-rule{padding:12px 0}
.lb .ws-flow .lb-row{flex-wrap:wrap}
.lb .ws-flow .lb-grow{min-width:min(180px,100%)}
.lb .ws-flow pre{font:12px/1.65 ui-monospace,monospace;max-height:320px;overflow:auto;padding:12px;background:var(--surface);border-radius:8px}
.lb .ws-flow h3{font-size:15px}
.lb .ws-flow .ws-state{font-size:12px;border-radius:6px;padding:2px 8px;color:var(--accent);background:var(--soft)}
.lb .ws-flow .ws-state[data-state="failed"]{color:light-dark(#ae3c24,#ffab94);background:light-dark(#fff2ef,#482723)}
.lb .ws-flow .ws-history{overflow-wrap:anywhere}
.lb .ws-flow .ws-step{display:flex;align-items:center;gap:10px}
.lb .ws-flow .ws-step b{font:600 12px/24px system-ui;width:24px;text-align:center;color:var(--accent);background:var(--soft);border-radius:7px}
.lb .ws-flow .ws-toolbar{background:var(--soft);border-radius:10px;padding:12px 14px}
.lb header select{max-width:min(40%,280px)}
@container(max-width:650px){
 .lb .ws-grid,.lb .ws-fields{grid-template-columns:minmax(0,1fr)}
 .lb .ws-stats{gap:4px;padding:8px}
 .lb .ws-settings{padding:14px}
}
`;
var importStyle = `
.lb dialog.ws-import{width:min(660px,94%);max-height:90vh;padding:22px;overflow:hidden}
.lb .ws-import-inner{display:flex;flex-direction:column;gap:16px;max-height:calc(90vh - 46px);min-height:0}
.lb .ws-import-body{min-height:0;overflow:auto;overscroll-behavior:contain;padding:3px 7px 5px 3px;scrollbar-gutter:stable}
.lb .ws-import-body :is(select,input,textarea){max-width:100%}
.lb .ws-import-body label,.lb .ws-import-body small,.lb .ws-import-message,.lb .ws-source{overflow-wrap:anywhere}
.lb .ws-import-body textarea{min-height:90px;font-weight:400}
.lb .ws-methods{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:11px;padding:4px}
.lb .ws-methods button{white-space:normal;padding:7px 3px;border-color:transparent;background:transparent}
.lb .ws-methods [aria-pressed=true]{background:var(--paper);border-color:var(--line);color:var(--accent);font-weight:600}
.lb .ws-import-message{min-height:39px;max-height:90px;overflow:auto;font-size:12px;overflow-anchor:none}
.lb .ws-source{padding:12px 16px;border-radius:10px;background:var(--soft);font-size:13px}
.lb .ws-source strong{color:var(--accent);display:block;margin-bottom:4px}
@container(max-width:550px){.lb dialog.ws-import{padding:14px}.lb .ws-methods button{font-size:12px}}
`;

// chrome-extension/manifest.json
var manifest_default = {
  manifest_version: 3,
  name: "workshop \xB7 Figma \u91C7\u96C6",
  version: "0.10.0",
  key: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEArF4NPyPuOUAhp2UnXeCQzC/q2hWitlGEu2iTrNNZDJt3KNDpC6gByGPxHUaiJ9dhkCsVnlAzMyJ4tJ3kulYMzf2XsOWYFXmgdZevhNrJxNWUuaU9P3UNB/Ry6kwnc8xR6CRI4R9W6w8ZyjQ9UM6M7CtSnUK4GjUGk59WRMCp7Mhl2XYHaVq+rCklW9ujmADi15Y+v6QDyBL26nar3/qhHbV2vV/+U+5U9c9Fjq2XvuUK/YNWfSqsAwoUZRVDvEKUoQmZx2oQH4KTM1KBBxRXrihEtPPH3c2/BOLQkTjgfn9h3pyulHdDXRvwPqVeU1PR5vexum7PV2sDo6po+KYU5QIDAQAB",
  minimum_chrome_version: "118",
  description: "\u7ECF\u672C\u6B21\u6388\u6743\uFF0C\u6838\u5B9E Figma \u771F\u5B9E\u9009\u533A\u5E76\u5BFC\u51FA\u7ED3\u6784\u3001\u539F\u751F PNG \u548C 2\xD7 / 3\xD7 \u5207\u56FE\uFF0C\u4EA4\u7ED9\u672C\u673A workshop \u6216\u4FDD\u5B58\u4E3A\u79BB\u7EBF\u8D44\u6599\u5305\u3002",
  permissions: ["debugger", "contextMenus"],
  host_permissions: ["https://www.figma.com/*", "https://figma.com/*"],
  background: { service_worker: "background.mjs", type: "module" },
  action: { default_title: "workshop \xB7 Figma \u91C7\u96C6", default_popup: "panel.html" },
  content_scripts: [{
    matches: [
      "https://www.figma.com/design/*",
      "https://www.figma.com/file/*",
      "https://figma.com/design/*",
      "https://figma.com/file/*"
    ],
    run_at: "document_start",
    js: ["context.js"]
  }],
  externally_connectable: { matches: ["http://127.0.0.1/*", "http://localhost/*"] },
  content_security_policy: {
    extension_pages: "script-src 'self'; object-src 'none'; connect-src 'none'; base-uri 'none'; frame-ancestors 'none'"
  }
};

// client.modules/bridge.js
var pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var ID = /^[a-p]{32}$/;
var disconnected = "\u672A\u68C0\u6D4B\u5230 Chrome \u6269\u5C55\u63A5\u53E3\u3002\u8BF7\u5728 Chrome \u4E2D\u52A0\u8F7D workshop \u91C7\u96C6\u6269\u5C55\uFF0C\u7136\u540E\u5237\u65B0 Flowx \u9875\u9762\u3002";
function send(id, payload) {
  if (!globalThis.chrome?.runtime?.sendMessage) return Promise.reject(Error(disconnected));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error("Chrome \u6269\u5C55\u54CD\u5E94\u8D85\u65F6")), 12e3);
    try {
      chrome.runtime.sendMessage(id, { ...payload, channel: "workshop/1" }, (result) => {
        clearTimeout(timer);
        if (chrome.runtime.lastError) reject(Error("\u672A\u6536\u5230\u6269\u5C55\u54CD\u5E94\uFF0C\u8BF7\u786E\u8BA4\u5DF2\u5728\u5F53\u524D Chrome \u4E2D\u542F\u7528 workshop \xB7 Figma \u91C7\u96C6\uFF0C\u5E76\u5237\u65B0\u9875\u9762\u3002"));
        else if (!result?.ok) reject(Error(result?.error || "\u6269\u5C55\u62D2\u7EDD\u4E86\u8BF7\u6C42"));
        else resolve(result);
      });
    } catch (error) {
      clearTimeout(timer);
      reject(error);
    }
  });
}
function createBridge({ message = send, submit = post, delay = pause } = {}) {
  const listeners = /* @__PURE__ */ new Set();
  const client = crypto.randomUUID();
  const heartbeat = (state, version) => submit("capture/connection", { client, state, version });
  async function ping(id) {
    let status;
    try {
      status = await message(id, { type: "ping" });
    } catch (e) {
      await heartbeat("missing").catch(() => {
      });
      throw e;
    }
    if (status.version !== manifest_default.version) {
      const version = /^\d+(?:\.\d+){1,3}$/.test(status.version) ? status.version : void 0;
      await heartbeat("offline", version).catch(() => {
      });
      throw Error("\u5F53\u524D\u6269\u5C55\u7248\u672C " + (version || "\u672A\u77E5") + "\uFF0C\u8BF7\u5728 chrome://extensions \u91CD\u65B0\u52A0\u8F7D workshop \u81F3 " + manifest_default.version + "\uFF0C\u7136\u540E\u5237\u65B0 Flowx\u3002");
    }
    return status;
  }
  let value = { connected: false, extension: "", message: "\u5C1A\u672A\u8FDE\u63A5" }, active3 = null, timer, generation = 0;
  function publish(change) {
    value = { ...value, ...change };
    for (const listener of listeners) listener();
  }
  function schedule(ms) {
    clearTimeout(timer);
    if (value.connected && !active3) timer = setTimeout(tick, ms);
  }
  function stop() {
    generation++;
    clearTimeout(timer);
    active3?.abort();
    if (value.connected) void heartbeat("offline").catch(() => {
    });
    publish({ connected: false, message: "\u5DF2\u65AD\u5F00\u8FDE\u63A5" });
  }
  async function connect(id, key = "", automatic = false) {
    if (!ID.test(id)) throw Error("\u8BF7\u8F93\u5165 Chrome \u6269\u5C55\u8BE6\u60C5\u4E2D 32 \u4F4D\u7684\u6269\u5C55 ID");
    if (active3) throw Error("\u8BF7\u7B49\u5F85\u6B63\u5728\u5904\u7406\u7684\u91C7\u96C6\u7ED3\u675F");
    const seq = ++generation;
    const status = await ping(id).catch((e) => {
      if (seq === generation) publish({ connected: false, message: e.message });
      throw e;
    });
    if (seq !== generation) return;
    const paired = !!key && status.publicKey === key;
    if (automatic && !paired) {
      await heartbeat("offline", status.version);
      return;
    }
    await heartbeat(status.busy ? "busy" : "ready", status.version);
    if (seq !== generation) return;
    publish({ connected: true, version: status.version, paired, key: paired ? key : "", extension: id, message: paired ? "\u5DF2\u8FDE\u63A5 \xB7 \u5DF2\u914D\u5BF9\u672C\u673A\u5DE5\u4F5C\u6D41" : "\u5DF2\u8FDE\u63A5 \xB7 \u7B49\u5F85\u8BF7\u6C42" });
    schedule(0);
  }
  async function process(job, id, signal) {
    const { requestId, lease } = job;
    const ref = { requestId, lease };
    const call = (type, data = {}) => message(id, { type, requestId, ...data });
    let last = "", lastAt = 0, completed = false;
    const progress = async (text4, report) => {
      signal.throwIfAborted();
      const mark2 = report?.stage + ":" + report?.count?.current + ":" + text4;
      if (mark2 === last && Date.now() - lastAt < 3e3) return;
      last = mark2;
      lastAt = Date.now();
      await submit("capture/progress", { ...ref, message: text4.slice(0, 240), report }, { signal });
      publish({ message: text4 });
    };
    try {
      signal.throwIfAborted();
      let status = await call("start", { url: job.url, mode: job.mode, reuse: job.reuse, ticket: job.ticket, scale: job.scale });
      while (status.state === "running") {
        await progress(status.message || "\u7B49\u5F85\u6269\u5C55\u786E\u8BA4", status.report);
        await delay(900);
        signal.throwIfAborted();
        status = await call("status");
      }
      if (status.state !== "ready") {
        if (status.report) await progress(status.message || "\u91C7\u96C6\u4E2D\u6B62", status.report);
        throw Error(status.message || "\u6269\u5C55\u672A\u8FD4\u56DE\u6709\u6548\u6570\u636E");
      }
      if (!Number.isInteger(status.chunks) || status.chunks < 1 || status.chunks > 1024) throw Error("\u5206\u5757\u6570\u91CF\u5F02\u5E38");
      const transfer = (unit, current, total2) => ({ stage: "transfer", count: { unit, current, total: total2 }, durations: status.report?.durations || {} });
      const parts = [];
      let total = 0;
      for (let i = 0; i < status.chunks; i++) {
        signal.throwIfAborted();
        if (i === 0 || Date.now() - lastAt > 800) await progress("\u63A5\u6536\u8BBE\u8BA1\u8D44\u6599 \xB7 " + (i + 1) + " / " + status.chunks, transfer("\u5206\u5757", i + 1, status.chunks));
        const { text: text4 } = await call("chunk", { index: i });
        if (typeof text4 !== "string" || !text4.length || text4.length > 12e4 || (total += text4.length) > 64 * 1024 * 1024)
          throw Error("\u6269\u5C55\u8FD4\u56DE\u7684\u5206\u5757\u65E0\u6548\u6216\u8D85\u9650");
        parts.push(text4);
      }
      await progress("\u5411\u672C\u673A\u4F20\u8F93\u8BBE\u8BA1\u8D44\u6599", transfer("\u4E0A\u4F20", 0, 100));
      const pack = JSON.parse(parts.join(""));
      const result = await submit("capture/finish", { ...ref, pack }, {
        signal,
        onProgress: (percent) => {
          if (percent === 100 || Date.now() - lastAt > 800) return progress("\u4E0A\u4F20\u8D44\u6599 \xB7 " + percent + "%", transfer("\u4E0A\u4F20", percent, 100));
        }
      });
      completed = true;
      publish({ message: result.message });
    } catch (error) {
      const reason = signal.aborted ? "\u8FDE\u63A5\u5DF2\u65AD\u5F00" : String(error.message).slice(0, 240);
      await call("cancel").catch(() => {
      });
      await submit("capture/fail", { ...ref, message: reason }).catch(() => {
      });
      if (!signal.aborted) publish({ message: reason });
    } finally {
      if (completed || !signal.aborted) await call("release").catch(() => {
      });
    }
  }
  async function tick() {
    if (!value.connected || active3) return;
    const id = value.extension;
    active3 = new AbortController();
    const { signal } = active3;
    try {
      const status = await ping(id);
      signal.throwIfAborted();
      if (value.paired && status.publicKey !== value.key) {
        await heartbeat("offline");
        throw Error("\u6269\u5C55\u914D\u5BF9\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5");
      }
      if (status.busy) {
        await heartbeat("busy", status.version);
        return;
      }
      const job = await submit("capture/claim", { client, version: status.version, ...value.paired ? { challenge: status.challenge } : {} }, { signal });
      if (job.pending) await process(job, id, signal);
    } catch (e) {
      if (!signal.aborted) publish({ connected: false, message: e.message });
    } finally {
      active3 = null;
      schedule(3200);
    }
  }
  return {
    stop,
    connect,
    poll: tick,
    snapshot: () => value,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
}

// client.modules/designs.js
import { createElement as h20, Fragment as Fragment2, useEffect as useEffect16, useRef as useRef13, useState as useState18 } from "react";

// client.modules/slice-view.js
import { createElement as h18, useEffect as useEffect14, useRef as useRef11, useState as useState16 } from "react";

// slice-svg.mjs
var import_saxes = __toESM(require_saxes(), 1);
var shapes = new Set("path circle ellipse rect polygon polyline line".split(" "));
var groups = new Set("g defs clipPath mask linearGradient radialGradient stop title desc".split(" "));
var attrs = new Set("id width height viewBox preserveAspectRatio d points x y x1 x2 y1 y2 cx cy r rx ry fx fy fr transform opacity fill fill-rule fill-opacity clip-rule clip-path stroke stroke-width stroke-linecap stroke-linejoin stroke-opacity stroke-dasharray stroke-dashoffset stroke-miterlimit vector-effect clipPathUnits mask mask-type maskUnits maskContentUnits gradientUnits gradientTransform offset stop-color stop-opacity spreadMethod color color-interpolation shape-rendering version role aria-label aria-hidden focusable".split(" "));
var svgNS = "http://www.w3.org/2000/svg";
var invalid = () => {
  throw Error("SVG \u4EC5\u652F\u6301\u72EC\u7ACB\u77E2\u91CF\u56FE\u5F62\uFF0C\u4E0D\u80FD\u5305\u542B\u811A\u672C\u3001\u5916\u90E8\u5F15\u7528\u6216\u5D4C\u5165\u56FE\u7247");
};
var size = (v) => /^(?:\d+(?:\.\d*)?|\.\d+)(?:px)?$/.test(v) ? parseFloat(v) : NaN;
function checkSvg(bytes, rect) {
  if (!bytes?.length || bytes.length > 1048576) throw Error("SVG \u6587\u4EF6\u987B\u5728 1 MiB \u4EE5\u5185");
  let text4;
  try {
    text4 = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw Error("SVG \u9700\u8981 UTF-8 \u7F16\u7801");
  }
  const parser = new import_saxes.SaxesParser({ xmlns: true });
  let depth = 0, count = 0, geometry = false;
  for (const event of ["doctype", "processinginstruction", "cdata"]) parser.on(event, invalid);
  parser.on("xmldecl", (d) => {
    if (d.encoding && !/^utf-8$/i.test(d.encoding)) invalid();
  });
  parser.on("opentag", (tag2) => {
    if (++depth > 64 || ++count > 1e4 || tag2.uri !== svgNS) invalid();
    if (depth === 1) {
      if (tag2.name !== "svg") invalid();
      const a = tag2.attributes;
      const box = a.viewBox?.value.trim().split(/[\s,]+/).map(Number);
      if (box && (box.length !== 4 || !box.every(Number.isFinite) || box[2] <= 0 || box[3] <= 0)) invalid();
      const width = a.width ? size(a.width.value) : box?.[2], height = a.height ? size(a.height.value) : box?.[3];
      if (!(width > 0 && height > 0 && width <= 8192 && height <= 8192 && Math.abs(width / height / (rect.width / rect.height) - 1) < 1e-3))
        throw Error("SVG \u5BBD\u9AD8\u6BD4\u987B\u4E0E\u5207\u56FE\u4E00\u81F4\uFF0C\u8BF7\u68C0\u67E5 width\u3001height \u6216 viewBox");
    } else if (shapes.has(tag2.name)) geometry = true;
    else if (!groups.has(tag2.name)) invalid();
    for (const [k, { value }] of Object.entries(tag2.attributes)) {
      if (k === "xmlns" && value === svgNS || k === "xmlns:xlink" && value === "http://www.w3.org/1999/xlink") continue;
      if (k === "style" && /^\s*mask-type:\s*(alpha|luminance);?\s*$/.test(value)) continue;
      if (!attrs.has(k) || /[\\<>{}@;]|\/\*|javascript:|data:/i.test(value)) invalid();
      if (/url/i.test(value) && !/^url\(#[\w.-]+\)$/.test(value)) invalid();
    }
  });
  parser.on("closetag", () => {
    depth--;
  });
  parser.on("error", () => {
    throw Error("SVG \u6587\u4EF6\u683C\u5F0F\u4E0D\u6B63\u786E");
  });
  parser.write(text4).close();
  if (!geometry) throw Error("SVG \u4E2D\u6CA1\u6709\u53EF\u7528\u7684\u77E2\u91CF\u56FE\u5F62");
}

// client.modules/slice-view.js
var css5 = `
.lb .wd-library{display:flex;flex-direction:column;height:100%;min-height:450px;gap:14px}
.lb .wd-library .wd-grid{flex:1;min-height:0;height:auto}
.lb .wd-toolbar{justify-content:space-between}
.lb .wd-toolbar select{max-width:min(100%,264px)!important;font-size:12px}
.lb .wd-tabs{display:inline-flex;max-width:100%;gap:3px;border-radius:9px;padding:3px;background:var(--surface);border:1px solid var(--line)}
.lb .wd-tabs button{background:transparent;color:var(--muted);border:0;padding:6px 12px;border-radius:6px}
.lb .wd-tabs button[aria-pressed=true]{color:var(--accent);background:var(--soft);font-weight:600}
.lb .wd-assets{display:grid;grid-template-columns:minmax(0,1fr) minmax(266px,34%);gap:16px;min-height:0;flex:1}
.lb .wd-tiles{display:grid;align-content:start;grid-template-columns:repeat(auto-fill,minmax(min(132px,100%),1fr));gap:12px;overflow:auto;scrollbar-gutter:stable}
.lb button.wd-tile{display:grid;gap:5px;align-content:start;text-align:left;padding:9px;border-radius:12px;overflow:hidden}
.lb .wd-tile[aria-pressed=true]{background:var(--soft);border-color:var(--accent)}
.lb .wd-tile small{font-size:11px}
.lb .wd-tile b{font-size:12px;font-weight:550}
.lb .wd-tile .wd-slice{min-height:0;height:98px;overflow:hidden;border-radius:7px;margin-bottom:4px}
.lb .wd-tile img{width:52px;height:52px}
.lb .wd-view.wd-details{min-height:0;overflow:auto;scrollbar-gutter:stable}
.lb .wd-details .wd-slice{flex:none;height:162px;padding:10px}
.lb .wd-details .wd-slice img{height:128px;width:100%;object-fit:contain}
.lb .wd-details .wd-uses{display:grid;gap:5px;max-height:none;overflow:visible}
.lb .wd-uses button{white-space:normal;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:8px}
.lb .wd-uses small{white-space:nowrap;font-variant-numeric:tabular-nums}
.lb .wd-download a{font-size:12px;white-space:nowrap}
.lb .wd-form{border-top:1px solid var(--line);padding-top:12px;gap:8px}
.lb .wd-form img{width:48px;height:48px;object-fit:contain}
.lb .wd-danger{color:var(--fx-danger,#ca604b)}
.lb .wd-details strong{font-size:13px}
.lb .wd-details .wd-sep{border-top:1px solid var(--line);padding-top:12px}
@container(max-width:660px){
 .lb .wd-library{height:auto;min-height:0}
 .lb .wd-assets{grid-template-columns:minmax(0,1fr)}
 .lb .wd-tiles{max-height:300px;grid-template-columns:repeat(auto-fill,minmax(min(116px,100%),1fr));gap:8px}
 .lb .wd-tabs button{padding-inline:8px}
 .lb .wd-library .wd-grid{flex:none}
}`;
var sliceStyles = css5;
async function replacement(file, rect) {
  const vector = /\.svg$/i.test(file.name) || file.type === "image/svg+xml";
  if (file.size > (vector ? 1 : 4) * 1048576) throw Error(vector ? "SVG \u4E0D\u80FD\u8D85\u8FC7 1 MiB" : "PNG \u4E0D\u80FD\u8D85\u8FC7 4 MiB");
  const data = new Uint8Array(await file.arrayBuffer());
  if (vector) checkSvg(data, rect);
  else if (data.length < 24 || ![137, 80, 78, 71, 13, 10, 26, 10].every((v, i) => data[i] === v)) throw Error("\u8BF7\u9009\u62E9 PNG \u6216 SVG \u6587\u4EF6");
  const { width, height } = rect;
  const sizes = [2, 3].map((scale) => ({ scale, w: Math.round(width * scale), h: Math.round(height * scale) }));
  if (!vector) {
    const view = new DataView(data.buffer);
    if (!sizes.some((s) => s.w === view.getUint32(16) && s.h === view.getUint32(20))) throw Error("PNG \u5C3A\u5BF8\u5E94\u4E3A " + sizes.map((s) => s.w + " \xD7 " + s.h).join(" \u6216 "));
  }
  const encoded = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = () => reject(Error("\u65E0\u6CD5\u8BFB\u53D6\u6587\u4EF6"));
    reader.readAsDataURL(file);
  });
  const src = "data:image/" + (vector ? "svg+xml" : "png") + ";base64," + encoded;
  const image = new Image();
  image.src = src;
  await image.decode();
  const files = sizes.map(({ scale, w, h: h22 }) => {
    if (!vector && image.naturalWidth === w && image.naturalHeight === h22) return { scale, base64: encoded };
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h22;
    canvas.getContext("2d").drawImage(image, 0, 0, w, h22);
    return { scale, base64: canvas.toDataURL("image/png").split(",")[1] };
  });
  return { src, payload: { files, ...vector ? { svg: encoded } : {} } };
}
function useFiles(api2, params, asset, visible) {
  const [result, set] = useState16(null), [attempt, retry] = useState16(0);
  const id = asset?.assetId;
  useEffect14(() => {
    if (!id || !visible) return;
    let live = true;
    api2("design/slice", { ...params, assetId: id }).then((data) => {
      if (data.assetId !== id) throw Error("\u5207\u56FE\u8D44\u6E90\u4E0D\u5339\u914D");
      const files = data.files.map((f) => ({ label: f.scale + "\xD7 PNG", suffix: "@" + f.scale + "x.png", url: "data:image/png;base64," + f.base64 }));
      if (data.svg) files.unshift({ label: "SVG", suffix: ".svg", url: "data:image/svg+xml;base64," + data.svg });
      if (live) set({ id, files });
    }).catch((e) => {
      if (live) set({ id, error: e.message });
    });
    return () => {
      live = false;
    };
  }, [id, params.batchId, attempt, visible]);
  return { ...result?.id === id ? result : {}, retry: () => {
    set(null);
    retry((n) => n + 1);
  } };
}
function Tile({ api: api2, params, entry, active: active3, choose, busy }) {
  const ref = useRef11(null);
  const [visible, show] = useState16(false);
  useEffect14(() => {
    if (!globalThis.IntersectionObserver) {
      show(true);
      return;
    }
    const observer = new IntersectionObserver(([e]) => show(e.isIntersecting), { rootMargin: "150px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const { files, error } = useFiles(api2, params, entry, visible);
  return button([
    h18("span", { className: "wd-slice", key: "preview" }, files ? h18("img", { src: files[0].url, alt: "" }) : entry.error ? "\u5F85\u8865\u91C7" : error ? "\u8BFB\u53D6\u5931\u8D25" : "\u2026"),
    h18("b", { className: "lb-truncate", key: "name" }, entry.name),
    h18("small", { className: "lb-truncate", key: "uses" }, entry.error ? "\u672A\u5BFC\u51FA" : (entry.svgId ? "SVG + PNG" : "PNG") + " \xB7 " + entry.uses.length + " \u5904")
  ], choose, "wd-tile", { ref, "aria-pressed": active3, title: entry.name, disabled: busy });
}
function Details({ api: api2, params, entry, batch, back, edit, readonly, busy }) {
  const { files, error, retry } = useFiles(api2, params, entry, true);
  const [chosen, choose] = useState16(0), [draft, setDraft] = useState16(null), [issue, fail] = useState16("");
  const input = useRef11(null);
  const uses = entry.uses || [entry], { width, height } = uses[0].rect;
  const selected = files?.[chosen] || files?.[0];
  async function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    fail("");
    setDraft({ reading: true });
    try {
      setDraft(await replacement(file, uses[0].rect));
    } catch (e2) {
      setDraft(null);
      fail(e2.message);
    }
  }
  const showDelete = draft?.remove;
  return h18(
    "section",
    { className: "lb-panel wd-view wd-details", "aria-label": "\u5207\u56FE\u8BE6\u60C5" },
    h18("div", { className: "wd-meta" }, h18("h3", null, entry.name), h18("small", null, width + " \xD7 " + height + " \xB7 " + uses.length + " \u5904\u5F15\u7528")),
    h18("div", { className: "wd-slice" }, entry.error ? h18("span", { className: "lb-error" }, entry.error) : selected ? h18("img", { src: selected.url, alt: entry.name }) : error ? button("\u91CD\u65B0\u8BFB\u53D6", retry, "", { title: error }) : "\u6B63\u5728\u8BFB\u53D6\u5207\u56FE\u2026"),
    files && h18("div", { className: "wd-tabs", "aria-label": "\u9884\u89C8\u683C\u5F0F" }, files.map((f, i) => button(f.label, () => choose(i), "", { key: f.label, "aria-pressed": selected === f }))),
    files && h18("div", { className: "lb-row lb-wrap wd-download" }, files.map((f) => h18("a", { key: f.label, href: f.url, download: entry.name + f.suffix }, "\u4E0B\u8F7D " + f.label))),
    files && !entry.svgId && h18("small", null, entry.svgError || "\u8BE5\u7248\u672C\u53EA\u6709 PNG\uFF0C\u539F\u751F SVG \u9700\u91CD\u65B0\u91C7\u96C6\u3002"),
    !readonly && entry.assetId && h18(
      "div",
      { className: "lb-stack wd-form" },
      h18("input", { type: "file", accept: ".png,.svg,image/png,image/svg+xml", hidden: true, ref: input, onChange: pick }),
      !draft ? h18(
        "div",
        { className: "lb-row lb-wrap" },
        button("\u66FF\u6362\u5207\u56FE", () => input.current.click(), "", { disabled: busy }),
        button("\u5220\u9664\u5207\u56FE", () => {
          fail("");
          setDraft({ remove: true });
        }, "wd-danger", { disabled: busy })
      ) : draft.reading ? h18("small", null, "\u6B63\u5728\u68C0\u67E5\u56FE\u7247\u2026") : h18(
        "div",
        { className: "lb-stack wd-form" },
        draft.src && h18("img", { src: draft.src, alt: "\u66FF\u6362\u9884\u89C8" }),
        h18("small", null, (showDelete ? "\u5220\u9664" : draft.payload.svg ? "\u7528 SVG \u66FF\u6362\u5E76\u751F\u6210\u4E24\u6863 PNG\uFF0C\u66F4\u65B0" : "\u7528 PNG \u66FF\u6362\u5E76\u751F\u6210\u53E6\u4E00\u500D\u7387\uFF0C\u79FB\u9664\u539F SVG\uFF0C\u66F4\u65B0") + "\u5168\u90E8 " + uses.length + " \u5904\u5F15\u7528\u3002\u53E6\u5B58\u4E3A\u65B0\u6279\u6B21\uFF0C\u4FDD\u7559\u539F\u7248\u672C\u3002"),
        h18(
          "div",
          { className: "lb-row lb-wrap" },
          button("\u53D6\u6D88", () => setDraft(null), "", { disabled: busy }),
          button(showDelete ? "\u786E\u8BA4\u5220\u9664" : "\u786E\u8BA4\u66FF\u6362", () => edit({ assetId: entry.assetId, action: showDelete ? "delete" : "replace", ...draft.payload }), showDelete ? "wd-danger" : "lb-primary", { disabled: busy })
        )
      ),
      !draft && h18("small", null, "\u53EF\u9009\u7B49\u6BD4\u4F8B SVG \u6216 2\xD7 / 3\xD7 PNG\u3002"),
      issue && h18("small", { role: "alert", className: "lb-error" }, issue)
    ),
    h18("strong", { className: "wd-sep" }, "\u5173\u8054\u8BBE\u8BA1\u7A3F"),
    h18("div", { className: "wd-uses" }, uses.map(({ frameNodeId, rect }, i) => button([
      h18("span", { key: "name", className: "lb-truncate" }, batch.items.find((f) => f.nodeId === frameNodeId)?.name || frameNodeId),
      h18("small", { key: "coords" }, rect.x + ", " + rect.y)
    ], () => back(frameNodeId), "", { key: i, title: frameNodeId, disabled: busy })))
  );
}
function AssetView({ api: api2, owner, batch, back, edit, busy, readonly, initial }) {
  const { resources = [], missing = [] } = batch.slices || {};
  const entries = [...resources, ...missing];
  const [picked, pick] = useState16(() => Math.max(0, resources.findIndex((r) => r.assetId === initial)));
  const params = { ...owner, batchId: batch.batchId };
  if (!entries.length) return h18("div", { className: "wd-empty" }, h18("h3", null, "\u6B64\u6279\u6B21\u6CA1\u6709\u5207\u56FE"), h18("small", null, "\u53EF\u5728 Figma \u4E2D\u6DFB\u52A0\u5207\u7247\u6216\u8BBE\u7F6E\u56FE\u5C42\u5BFC\u51FA\uFF0C\u518D\u91CD\u65B0\u91C7\u96C6\u3002"));
  return h18(
    "div",
    { className: "wd-assets" },
    h18("div", { className: "wd-tiles", "aria-label": "\u5207\u56FE\u7F51\u683C" }, entries.map((entry, i) => h18(Tile, { key: entry.assetId || i, api: api2, params, entry, active: i === picked, choose: () => pick(i), busy }))),
    h18(Details, { key: picked, api: api2, params, batch, entry: entries[picked], back, edit, busy, readonly })
  );
}

// client.modules/capture.js
import { createElement as h19, useEffect as useEffect15, useRef as useRef12, useState as useState17, useSyncExternalStore as useSyncExternalStore2 } from "react";
function sample() {
  const frame = (id, title, x, label2) => ({
    nodeId: id,
    purpose: "design",
    path: ["42:8"],
    document: {
      id,
      type: "FRAME",
      name: title,
      absoluteBoundingBox: { x, y: 0, width: 390, height: 844 },
      children: [
        {
          id: id + "1",
          name: "\u624B\u673A\u53F7",
          type: "TEXT",
          characters: "\u8F93\u5165\u624B\u673A\u53F7",
          absoluteBoundingBox: { x: x + 24, y: 128, width: 300, height: 24 },
          style: { fontSize: 16, fontFamily: "System" }
        },
        {
          id: id + "2",
          name: "\u83B7\u53D6\u9A8C\u8BC1\u7801\u6309\u94AE",
          type: "INSTANCE",
          componentId: "20:7",
          absoluteBoundingBox: { x: x + 24, y: 200, width: 342, height: 48 },
          fills: [{ type: "SOLID", color: { r: 0.1, g: 0.46, b: 0.4 } }],
          children: [{ id: id + "3", type: "TEXT", name: "\u64CD\u4F5C", characters: label2, absoluteBoundingBox: { x: x + 100, y: 212, width: 180, height: 24 } }]
        },
        { id: id + "4", name: "\u5E2E\u52A9", type: "VECTOR", absoluteBoundingBox: { x: x + 340, y: 48, width: 24, height: 24 } }
      ]
    }
  });
  return {
    schema: "workshop.design/1",
    fileKey: "workshopExample",
    rootId: "42:8",
    expectedIds: ["42:9", "42:10"],
    items: [frame("42:9", "\u9A8C\u8BC1\u7801\u767B\u5F55 \xB7 \u9ED8\u8BA4", 0, "\u83B7\u53D6\u9A8C\u8BC1\u7801"), frame("42:10", "\u9A8C\u8BC1\u7801\u767B\u5F55 \xB7 \u5012\u8BA1\u65F6", 470, "60 \u79D2\u540E\u91CD\u53D1")],
    evidence: { kind: "example" }
  };
}

// client.modules/designs.js
var purposeNames = { design: "\u8BBE\u8BA1\u7A3F", reference: "\u53C2\u8003", asset: "\u5207\u56FE" };
var css6 = `
.lb .wd-grid{display:grid;grid-template-columns:minmax(188px,31%) minmax(0,1fr);gap:16px;height:100%;min-height:405px;overflow-wrap:anywhere}
.lb .wd-grid>*{min-width:0;min-height:0}
.lb .wd-list{overflow:auto;scrollbar-gutter:stable}
.lb .wd-item{max-width:100%;width:100%;text-align:left;margin:0 0 6px;display:grid;gap:3px}
.lb .wd-item[aria-pressed=true]{border-color:var(--accent);background:var(--soft)}
.lb .wd-item b,.lb .wd-item small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lb .wd-view{display:flex;flex-direction:column;gap:12px}
.lb .wd-view select[aria-label="\u8BBE\u8BA1\u7248\u672C"]{width:min(45%,245px);font-size:12px}
.lb .wd-meta{display:flex;flex-direction:column;gap:4px}
.lb .wd-meta small{font-variant-numeric:tabular-nums;user-select:text}
.lb .wd-canvas{flex:1;min-height:180px;overflow:auto;background:var(--surface);border-radius:10px;display:flex}
.lb .wd-canvas>*{margin:auto}
.lb .wd-canvas img{display:block;flex:none;object-fit:contain;max-height:100%;max-width:100%}
.lb .wd-canvas img.wd-full{max-height:none;max-width:none}
.lb .wd-slice{min-height:128px;flex:1;display:grid;place-items:center;overflow:auto;border-radius:10px;background-color:var(--surface);background-image:repeating-conic-gradient(#8882 0 25%,transparent 0 50%);background-size:16px 16px}
.lb .wd-slice img{max-width:100%;max-height:260px;object-fit:contain}
.lb .wd-uses{max-height:160px;overflow:auto;display:flex;flex-wrap:wrap;gap:6px}
.lb .wd-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.lb .wd-alert{overflow:auto;max-height:60px;overflow-wrap:anywhere}
.lb .wd-toolbar .wd-recapture{margin-left:auto;flex:none;min-width:94px}
.lb .wd-collection{display:block;line-height:20px;min-height:20px}
.lb .wd-collection[role=alert]{overflow-wrap:anywhere}
.lb .wd-review{border-left:3px solid var(--accent);padding:7px 12px;background:var(--soft);border-radius:5px;overflow-wrap:anywhere}
.lb .wd-review small{display:block;margin-top:3px;line-height:1.55}
.lb .wd-review b{font-size:13px}
.lb .wd-item .wd-check{color:var(--accent);margin-right:7px;font-size:12px}
.lb .wd-empty{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:42px 0}
@container(max-width:660px){
 .lb .wd-grid{grid-template-columns:minmax(0,1fr);height:auto;gap:10px}
 .lb .wd-list{max-height:145px}
 .lb .wd-view{padding:12px;gap:10px}
 .lb .wd-canvas{flex:0 0 clamp(220px,42vh,460px)}
}
`;
var row4 = (...children) => h20("div", { className: "lb-row lb-wrap" }, ...children);
var note2 = (value) => h20("small", null, value);
var imageLabel = (item) => !item.scale ? item.purpose === "reference" ? "\u65E0\u9644\u56FE" : "\u7F3A\u56FE" : (item.scale === 1 ? "\u9884\u89C8\u56FE" : item.purpose === "asset" ? "\u5207\u56FE" : "\u539F\u56FE") + " " + item.scale + "\xD7";
function pickImage(file) {
  return new Promise((resolve, reject) => {
    if (file.size > 12 * 1024 * 1024) return reject(Error("\u5355\u5F20 PNG \u4E0D\u80FD\u8D85\u8FC7 12 MiB"));
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = () => reject(Error("\u65E0\u6CD5\u8BFB\u53D6 PNG"));
    reader.readAsDataURL(file);
  });
}
function Inspector({ item, src, pending, error, retry, patch, busy, readonly, remove }) {
  const [confirm, ask] = useState18(false);
  const [scale, setScale] = useState18(String(item.scale || 2));
  const [full, setFull] = useState18(false);
  const png = useRef13(null);
  function download2() {
    const link = document.createElement("a");
    link.download = item.nodeId.replace(/[^\w.-]/g, "_") + "@" + item.scale + "x.png";
    link.href = src;
    link.click();
  }
  return h20(
    Fragment2,
    null,
    h20("div", { className: "wd-canvas" }, error ? row4(h20("span", { className: "lb-error", role: "alert" }, error), button("\u91CD\u8BD5", retry)) : src ? h20("img", { src, className: full ? "wd-full" : "", alt: item.name + " \xB7 " + imageLabel(item) }) : note2(pending ? "\u6B63\u5728\u8BFB\u53D6\u539F\u56FE\u2026" : "\u6682\u65E0 PNG\uFF0C\u53EF\u5728\u4E0B\u65B9\u8865\u5145\u3002")),
    h20(
      "div",
      { className: "wd-actions" },
      item.pngId && row4(
        button(full ? "\u9002\u5E94\u7A97\u53E3" : "\u5B9E\u9645\u50CF\u7D20", () => setFull((v) => !v), "", { "aria-pressed": full, disabled: !src }),
        button("\u4E0B\u8F7D PNG", download2, "", { disabled: !src })
      ),
      !readonly && row4(
        h20(
          "select",
          { "aria-label": "\u8865\u56FE\u500D\u7387", value: scale, disabled: busy, onChange: (e) => setScale(e.target.value) },
          h20("option", { value: "2" }, "2\xD7 \u539F\u56FE"),
          h20("option", { value: "3" }, "3\xD7 \u539F\u56FE"),
          h20("option", { value: "1" }, "1\xD7 \u9884\u89C8")
        ),
        h20("input", { type: "file", hidden: true, accept: ".png,image/png", ref: png, onChange: (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) patch(file, Number(scale));
        } }),
        button(item.pngId ? "\u66FF\u6362 PNG" : "\u8865\u5145 PNG", () => png.current.click(), "", { disabled: busy, title: "\u8865\u56FE\u5C06\u4FDD\u5B58\u5230\u72EC\u7ACB\u6279\u6B21\uFF0C\u539F\u6279\u6B21\u4E0D\u53D8" })
      ),
      remove && (confirm ? row4(note2("\u79FB\u9664\u540E\u91CD\u65B0\u751F\u6210 UI Spec\uFF0C\u539F\u7248\u4FDD\u7559\u3002"), button("\u53D6\u6D88", () => ask(false)), button("\u786E\u8BA4\u5220\u9664", remove, "", { disabled: busy })) : button("\u5220\u9664\u8BBE\u8BA1\u7A3F", () => ask(true), "lb-quiet", { disabled: busy }))
    )
  );
}
function Empty2({ doc, run, busy }) {
  const upload = useRef13(null);
  function load(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) run(async () => {
      if (file.size > 64 * 1024 * 1024) throw Error("\u8D44\u6599\u5305\u4E0D\u80FD\u8D85\u8FC7 64 MiB");
      try {
        return JSON.parse(await file.text());
      } catch {
        throw Error("\u8BF7\u9009\u62E9\u6709\u6548\u7684 UTF-8 JSON \u6587\u4EF6");
      }
    });
  }
  const demo = doc.target === "https://www.figma.com/design/workshopExample/Design?node-id=42-8";
  return h20(
    "div",
    { className: "wd-empty" },
    h20("h3", null, "\u6682\u65E0\u8BBE\u8BA1\u7A3F"),
    note2(demo ? "\u793A\u4F8B\u4EC5\u5305\u542B\u8BBE\u8BA1\u7ED3\u6784\uFF0C\u4E0D\u542B\u539F\u56FE\u3002" : doc.links?.candidates?.length ? "\u70B9\u51FB\u300C\u91CD\u65B0\u91C7\u96C6\u300D\u4ECE Figma \u83B7\u53D6\u8BBE\u8BA1\u7A3F\uFF0C\u6216\u5BFC\u5165\u8BBE\u8BA1\u8D44\u6599\u3002" : "\u53EF\u5BFC\u5165\u8BBE\u8BA1\u8D44\u6599\uFF0C\u6216\u5728\u9700\u6C42\u6B63\u6587\u4E2D\u6DFB\u52A0 Figma \u8282\u70B9\u94FE\u63A5\u3002"),
    demo ? button("\u8F7D\u5165\u4E24\u5F20\u793A\u4F8B\u7A3F", () => run(sample), "", { disabled: busy }) : row4(
      h20("input", { type: "file", hidden: true, accept: ".json,application/json", ref: upload, onChange: load }),
      button("\u5BFC\u5165 JSON", () => upload.current.click(), "", { disabled: busy })
    )
  );
}
function Manager(props) {
  const { doc, api: api2, post: post2, notify, selectBatch } = props;
  const [tick, reload] = useState18(0);
  const retry = () => reload((n) => n + 1);
  const { list: list2, owner, batchId, error: listError } = useBatches(props, tick);
  const [batch, setBatch] = useState18(null);
  const [slices, showSlices] = useState18(false);
  const [receipt, setReceipt] = useState18(null);
  const [selected, select] = useState18("");
  const [image, setImage] = useState18(null);
  const [readError, failRead] = useState18("");
  const [error, fail] = useState18("");
  const [working, work] = useState18(false);
  const listRef = useRef13(null);
  const alive = useRef13(true);
  useEffect16(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  useEffect16(() => {
    if (!batchId) return;
    let current = true;
    failRead("");
    api2("design/read", { ...owner, batchId, preview: "1" }).then((data) => {
      if (!current) return;
      setBatch(data);
      select((old) => data.items.some((i) => i.nodeId === old) ? old : data.items[0]?.nodeId);
    }).catch((e) => {
      if (current) failRead(e.message);
    });
    return () => {
      current = false;
    };
  }, [batchId, tick]);
  const item = batch?.items.find((i) => i.nodeId === selected);
  const ready = batch && batch.batchId === batchId;
  useEffect16(() => {
    if (!ready || !item?.pngId) return;
    let current = true;
    const nodeId = item.nodeId;
    api2("design/detail", { ...owner, batchId, nodeId, preview: "1" }).then((data) => {
      if (!current) return;
      if (data.nodeId !== nodeId || !data.png?.base64) throw Error("\u672A\u8BFB\u53D6\u5230\u5F53\u524D\u8BBE\u8BA1\u7A3F\u7684\u539F\u56FE");
      setImage({ batchId, nodeId, src: "data:image/png;base64," + data.png.base64 });
    }).catch((e) => {
      if (current) setImage({ batchId, nodeId, error: e.message });
    });
    return () => {
      current = false;
    };
  }, [ready, batchId, item]);
  const preview = image?.batchId === batchId && image?.nodeId === selected ? image : null;
  const pending = !ready || !!(item?.pngId && !preview);
  async function save(request2) {
    if (working) return;
    work(true);
    fail("");
    try {
      const result = await request2();
      if (!alive.current) return;
      setReceipt(result.version ? result : null);
      selectBatch(result.batchId);
      retry();
      notify();
    } catch (e) {
      if (alive.current) fail(e.message);
    } finally {
      if (alive.current) work(false);
    }
  }
  const patch = (file, scale) => save(async () => post2("design/patch", {
    ...owner,
    batchId,
    expectedLatest: list2[0].batchId,
    nodeId: selected,
    png: { scale, base64: await pickImage(file) }
  }));
  const message = readError || listError || error;
  const status = message ? h20(
    "div",
    { className: "wd-alert lb-row lb-error", role: "alert" },
    message,
    (readError || listError) && button("\u91CD\u8BD5", retry)
  ) : working ? h20("small", { role: "status" }, "\u6B63\u5728\u4FDD\u5B58\u8BBE\u8BA1\u8D44\u6599\u2026") : null;
  if (props.readonly && list2 && !list2.length) return note2("\u8BE5\u7248\u672C\u6CA1\u6709\u8BBE\u8BA1\u8D44\u6599");
  const collection = doc.collection;
  const running = collection?.state === "running";
  const warning = collection && ["failed", "partial", "empty"].includes(collection.state);
  const count = doc.links?.candidates?.length || 0;
  const canCapture = !props.readonly && props.recapture && count > 0;
  const progress = running ? "\u6B63\u5728\u91C7\u96C6\u8BBE\u8BA1\u8D44\u6599 " + collection.index + "/" + collection.total + (collection.message ? " \xB7 " + collection.message : "") : warning ? (collection.state === "failed" ? "\u91C7\u96C6\u5931\u8D25 \xB7 " : "") + collection.message : "Figma \u94FE\u63A5 " + count + " \u4E2A \xB7 \u4EC5\u66F4\u65B0\u8BBE\u8BA1\u8D44\u6599\uFF0C\u4FDD\u7559\u5386\u53F2\u7248\u672C";
  const banner = !props.readonly && (canCapture || running || warning) && h20("small", {
    className: "wd-collection " + (warning ? "lb-error" : "lb-truncate"),
    title: progress,
    role: warning ? "alert" : running ? "status" : void 0
  }, progress);
  const info = ready ? batch.slices : null;
  const missing = info?.missing.length || 0;
  const review = ready && batch.scopeReview;
  const clean = (s) => s.normalize("NFKC").toLowerCase().replace(/[\s【】[\]·]/gu, "");
  const priority = review?.title ? batch.items.filter((i) => i.purpose === "design" && !clean(i.name).includes(clean(review.title))) : [];
  function inspectNext() {
    const next = priority[(priority.findIndex((i) => !slices && i.nodeId === selected) + 1) % priority.length];
    showSlices(false);
    select(next.nodeId);
    requestAnimationFrame(() => {
      const list3 = listRef.current, entry = list3?.querySelector("[aria-pressed=true]");
      if (!entry) return;
      const rect = entry.getBoundingClientRect(), bounds = list3.getBoundingClientRect();
      if (rect.top < bounds.top || rect.bottom > bounds.bottom) list3.scrollTop += rect.top - bounds.top;
    });
  }
  const scopeNotice = review && !warning && h20(
    "div",
    { className: "lb-row lb-wrap wd-review", role: "status" },
    h20(
      "div",
      { className: "lb-grow", style: { minWidth: "min(100%,230px)" } },
      running ? h20("b", { className: "wd-collection lb-truncate", title: progress }, progress) : h20("b", null, "\u91C7\u96C6\u5B8C\u6210 \xB7 \u8303\u56F4\u5F85\u6838\u5BF9"),
      h20("small", null, "\u539F\u56FE " + review.originals + "/" + review.designs + "\uFF0C\u5207\u56FE " + review.slices + " \u4E2A\u3002" + (review.title ? "\u94FE\u63A5\u6307\u5411\u6807\u9898\u300C" + review.title + "\u300D\uFF0C\u753B\u677F\u6309\u540D\u79F0\u548C\u4F4D\u7F6E\u63A8\u65AD\u3002" : review.warnings.join("\uFF1B")) + (priority.length ? priority.length + " \u5F20\u540D\u79F0\u4E0D\u542B\u6807\u9898\uFF0C\u5EFA\u8BAE\u4F18\u5148\u67E5\u770B\u3002" : "") + (review.title && review.warnings.length > 1 ? review.warnings.slice(1).join("\uFF1B") : "") + "\u8303\u56F4\u6B63\u786E\u65E0\u9700\u91CD\u91C7\uFF0C\u6F0F\u91C7\u8BF7\u6539\u7528\u5305\u542B\u5168\u90E8\u753B\u677F\u7684\u5206\u533A\u94FE\u63A5\u3002")
    ),
    priority.length > 0 && button("\u9010\u5F20\u67E5\u770B", inspectNext, "", { disabled: working, title: "\u4F9D\u6B21\u9884\u89C8\u540D\u79F0\u4E0D\u542B\u6807\u9898\u7684\u753B\u677F\uFF0C\u4EC5\u5207\u6362\u9884\u89C8\uFF0C\u4E0D\u4FEE\u6539\u8BBE\u8BA1\u7A3F" })
  );
  const tabs2 = h20(
    "div",
    { className: "lb-row lb-wrap wd-toolbar" },
    !!list2?.length && h20(
      "div",
      { className: "wd-tabs", "aria-label": "\u8BBE\u8BA1\u8D44\u6599\u5206\u7C7B" },
      button("\u8BBE\u8BA1\u7A3F " + (ready ? batch.items.length : "\u2026"), () => showSlices(false), "", { "aria-pressed": !slices, disabled: working }),
      button("\u5207\u56FE\u8D44\u6E90 " + (ready ? info?.resources.length || 0 : "\u2026"), () => showSlices(true), "", { "aria-pressed": slices, disabled: working })
    ),
    !!list2?.length && h20(BatchPicker, { list: list2, batchId, disabled: working, selectBatch: (value) => {
      fail("");
      setReceipt(null);
      selectBatch(value);
    } }),
    canCapture && button(running ? "\u91C7\u96C6\u4E2D\u2026" : "\u91CD\u65B0\u91C7\u96C6", props.recapture, "lb-primary wd-recapture", {
      disabled: props.busy || working || running,
      title: "\u4ECE\u6B63\u6587\u5168\u90E8 Figma \u94FE\u63A5\u91CD\u65B0\u83B7\u53D6\u539F\u7A3F\u548C\u5207\u56FE\uFF0C\u4FDD\u7559\u5386\u53F2\u7248\u672C\uFF0C\u4E0D\u542F\u52A8\u5DE5\u4F5C\u6D41"
    })
  );
  if (!list2?.length) return h20(
    "section",
    { className: "lb-stack" },
    h20("style", null, css6 + sliceStyles),
    canCapture && tabs2,
    banner,
    list2 ? h20(Empty2, { doc, busy: working || running, run: (load) => save(async () => post2("design/import", { ...owner, pack: await load() })) }) : !status && note2("\u6B63\u5728\u8BFB\u53D6\u8BBE\u8BA1\u8D44\u6599\u2026"),
    status
  );
  const active3 = list2.find((x) => x.batchId === batchId);
  const latest = list2.find((v) => v.fileKey === active3?.fileKey && v.rootId === active3?.rootId);
  return h20(
    "section",
    { className: "wd-library" },
    h20("style", null, css6 + sliceStyles),
    tabs2,
    scopeNotice || banner,
    status,
    slices && ready && h20(
      "div",
      { className: "lb-row lb-wrap" },
      h20("small", { className: "lb-grow" }, (info?.resources.filter((r) => r.svgId).length || 0) + " \u4E2A SVG \xB7 " + (info?.resources.reduce((n, r) => n + r.uses.length, 0) || 0) + " \u5904\u5F15\u7528" + (missing ? " \xB7 \u5F85\u8865 " + missing + " \u5904" : "") + (latest?.batchId !== batchId || props.readonly ? " \xB7 \u53EA\u8BFB" : "")),
      receipt?.batchId === batchId && h20("small", { role: "status" }, "\u5DF2\u4FDD\u5B58\u4E3A v" + receipt.version)
    ),
    slices ? ready ? h20(AssetView, {
      key: batchId,
      api: api2,
      batch,
      owner,
      initial: receipt?.assetId,
      busy: props.busy || working || running,
      readonly: props.readonly || latest?.batchId !== batchId,
      edit: (input) => save(() => post2("manual/slice", { ...owner, batchId, ...input })),
      back: (id) => {
        select(id);
        showSlices(false);
      }
    }) : !readError && note2("\u6B63\u5728\u8BFB\u53D6\u5207\u56FE\u6E05\u5355\u2026") : h20(
      "section",
      { className: "wd-grid", "aria-busy": !!(pending && !readError || working) },
      h20(
        "div",
        { className: "wd-list", ref: listRef, "aria-label": "\u8BBE\u8BA1\u7A3F\u5217\u8868" },
        batch?.items.map((i) => button(
          [
            h20("b", { key: "name" }, priority.includes(i) && h20("span", { className: "wd-check" }, "\u6838\u5BF9"), i.name),
            h20("small", { key: "meta" }, purposeNames[i.purpose] + " \xB7 " + i.nodeId + " \xB7 " + imageLabel(i))
          ],
          () => {
            fail("");
            select(i.nodeId);
          },
          "wd-item",
          { key: i.nodeId, title: i.name, "aria-pressed": selected === i.nodeId, disabled: working || !ready }
        ))
      ),
      h20(
        "section",
        { className: "lb-panel wd-view" },
        row4(h20(
          "div",
          { className: "wd-meta lb-grow" },
          ready && !item ? h20("h3", null, "\u6682\u65E0\u8BBE\u8BA1\u7A3F") : ready && item ? h20("h3", { className: "lb-truncate", title: item.name }, item.name) : !readError && note2("\u6B63\u5728\u8BFB\u53D6\u8BBE\u8BA1\u7A3F\u2026"),
          ready && !item && note2(canCapture ? "\u8BE5\u8BBE\u8BA1\u7248\u672C\u5DF2\u6E05\u7A7A\uFF0C\u53EF\u67E5\u770B\u5386\u53F2\u6279\u6B21\u6216\u91CD\u65B0\u91C7\u96C6\u3002" : "\u8BE5\u8BBE\u8BA1\u7248\u672C\u5DF2\u6E05\u7A7A\uFF0C\u53EF\u67E5\u770B\u5386\u53F2\u6279\u6B21\u3002"),
          ready && item && note2(item.nodeId + " \xB7 " + item.width + " \xD7 " + item.height + " \xB7 " + imageLabel(item))
        )),
        ready && item && h20(Inspector, {
          key: batchId + "/" + selected,
          item,
          patch,
          readonly: props.readonly || latest?.batchId !== batchId,
          remove: !props.readonly && props.action && latest?.batchId === batchId ? () => props.action("remove", { batchId, nodeId: item.nodeId }) : null,
          src: preview?.src,
          error: preview?.error,
          retry: () => {
            setImage(null);
            retry();
          },
          pending,
          busy: props.busy || working || pending || running
        })
      )
    )
  );
}
function Designs(props) {
  const { project, id, revision } = props.doc;
  return h20(Manager, { ...props, key: project + "/" + id + "/" + revision });
}

// client.js
var inject = ["slots", "shell"];
var reference = ({ project, id, revision }) => ({ project, id, revision });
var date = (value) => new Date(value).toLocaleDateString("zh-CN");
var tabs = ["\u9700\u6C42\u6B63\u6587", "\u8BBE\u8BA1\u8D44\u6599", "AI \u8FDB\u5EA6", "\u7248\u672C\u5BF9\u6BD4", "\u624B\u52A8\u64CD\u4F5C"];
async function readLibrary(project, archived = false) {
  const data = await api("library", { tree: "1", ...project ? { project } : {}, ...archived ? { archived: "1" } : {} });
  return { ...data, archived };
}
function Workbench({ storage, sidebar, closeSidebar, bridge, FilePicker }) {
  const [focusRun, focus] = useState19("");
  const [batchId, selectBatch] = useState19("");
  const [refresh, bump] = useState19(0);
  const [lib, setLib] = useState19(null);
  const [doc, setDoc] = useState19(null);
  const [tab, setTab] = useState19(tabs[0]);
  const [newProject, setNewProject] = useState19("");
  const [search2, setSearch] = useState19("");
  const [mode, setMode] = useState19("");
  const [checkState, setCheckState] = useState19(null);
  const [notice, setNotice] = useState19("");
  const [error, setError] = useState19("");
  const [busy, setBusy] = useState19(false);
  const lock = useRef14(false);
  const currentProject = lib?.project || "";
  function open(next, project = "") {
    setNewProject(project);
    setError("");
    setNotice("");
    setMode(next);
  }
  async function run(fn) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await fn();
    } catch (e) {
      setError(e.message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  async function load(project, requested, nextTab = tabs[0], archive = false) {
    const data = await readLibrary(project, archive);
    const rows = data.documents;
    const item = rows.find((row5) => row5.id === requested?.id);
    const ref = item ? { project: data.project, id: item.id, revision: requested.revision || item.revision } : rows.length ? { project: data.project, id: rows[0].id, revision: rows[0].revision } : null;
    const selected = ref ? await api("document", ref) : null;
    if (selected?.project !== doc?.project || selected?.id !== doc?.id || selected?.revision !== doc?.revision) {
      selectBatch("");
      focus("");
    }
    bump((n) => n + 1);
    setLib(data);
    setCheckState(null);
    setDoc(selected);
    setTab(nextTab);
    if (archive !== !!lib?.archived) setSearch("");
    const last = ref || { project: data.project };
    if (!archive && data.project) void storage.set("last", last).catch(() => setError("\u672A\u80FD\u4FDD\u5B58\u4E0A\u6B21\u6D4F\u89C8\u4F4D\u7F6E"));
  }
  function navigate(project, ref, nextTab, archive = false) {
    void run(() => load(project, ref, nextTab, archive));
  }
  useEffect17(() => {
    void run(async () => {
      const last = await storage.get("last");
      await load(last?.project, last);
    });
  }, []);
  useEffect17(() => {
    if (!lib) return;
    let active3 = true;
    async function sync() {
      if (lock.current || !active3) return;
      try {
        const data = await readLibrary(currentProject, lib.archived);
        if (!active3 || lock.current) return;
        setLib(data);
        if (doc && !data.documents.some((row5) => row5.id === doc.id)) {
          navigate(currentProject, null, tabs[0], lib.archived);
          return;
        }
        const latest = data.documents.find((row5) => row5.id === doc?.id);
        if (latest && (latest.revision !== doc.latest || doc.revision === latest.revision && latest.edit !== doc.edit))
          setNotice("\u6B64\u9700\u6C42\u6709\u65B0\u5185\u5BB9\uFF0C\u91CD\u65B0\u8F7D\u5165\u53EF\u67E5\u770B");
      } catch (e) {
        if (active3) setError(e.message);
      }
    }
    const stop = storage.onChange((key) => {
      if (!key || key === "updated") {
        bump((n) => n + 1);
        void sync();
      }
    });
    window.addEventListener("focus", sync);
    return () => {
      active3 = false;
      stop();
      window.removeEventListener("focus", sync);
    };
  }, [lib, doc]);
  function notify() {
    bump((n) => n + 1);
    void storage.set("updated", crypto.randomUUID()).catch(() => setError("\u5DF2\u4FDD\u5B58\uFF0C\u7A97\u53E3\u540C\u6B65\u6682\u65F6\u4E0D\u53EF\u7528"));
  }
  const collecting = doc?.collection?.state === "running";
  useEffect17(() => {
    if (!collecting) return;
    const ref = reference(doc);
    let alive = true, timer;
    async function poll() {
      try {
        const collection = await post("launch/collection", ref);
        if (!alive) return;
        setDoc((old) => old?.id === ref.id && old.revision === ref.revision ? { ...old, collection } : old);
        if (collection.state !== "running") {
          if (collection.batches?.length) selectBatch(collection.batches[0]);
          setNotice(collection.message || "\u8BF7\u6838\u5BF9\u8BBE\u8BA1\u8D44\u6599");
          notify();
          return;
        }
      } catch {
      }
      if (alive) timer = setTimeout(poll, 1200);
    }
    timer = setTimeout(poll, 600);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [collecting, doc?.project, doc?.id, doc?.revision]);
  function recapture() {
    void run(async () => {
      const collection = await post("launch/recapture", reference(doc));
      setDoc((old) => ({ ...old, collection }));
      setNotice(collection.message);
    });
  }
  function launch(input) {
    void run(async () => {
      const result = await post("launch/submit", input);
      setSearch("");
      try {
        await load(input.project, result, result.collection?.total ? "\u8BBE\u8BA1\u8D44\u6599" : "\u9700\u6C42\u6B63\u6587");
      } catch (e) {
        if (!result.runId) throw e;
      }
      notify();
      if (result.runId) {
        focus(result.runId);
        open("monitor");
      } else {
        setMode("");
        setNotice("\u9700\u6C42\u5DF2\u4FDD\u5B58 \xB7 " + result.collection.message);
      }
    });
  }
  function submit({ name, title, text: text4 }) {
    void run(async () => {
      if (mode !== "project" && (!text4.trim() || !title.trim() || text4.includes("\0"))) {
        throw Error("\u8BF7\u63D0\u4F9B\u6807\u9898\u548C\u6709\u6548\u7684\u975E\u7A7A\u6B63\u6587");
      }
      const project = mode === "project" || !currentProject ? (await post("project", { name })).id : currentProject;
      if (mode === "project") {
        await load(project);
        setSearch("");
        setNotice("\u9879\u76EE\u5DF2\u521B\u5EFA");
      } else {
        const result = await post("import", {
          project,
          title,
          text: text4,
          ...mode === "update" ? { id: doc.id, expected: doc.latest } : { expected: 0 }
        });
        await load(project, result, mode === "update" && !result.reused ? "\u7248\u672C\u5BF9\u6BD4" : tabs[0]);
        setSearch("");
        setNotice(result.reused ? "\u6B63\u6587\u672A\u53D8\uFF0C\u5DF2\u6CBF\u7528\u539F\u7248\u672C" : "\u5DF2\u4FDD\u5B58 r" + result.revision);
      }
      setMode("");
      notify();
    });
  }
  function selectTarget(target) {
    void run(async () => {
      const result = await post("target", { ...reference(doc), edit: doc.edit, target });
      setLib((old) => ({ ...old, documents: old.documents.map((row5) => row5.id === doc.id && row5.revision === doc.revision ? { ...row5, status: "ready", edit: result.edit } : row5) }));
      setDoc((old) => ({ ...old, ...result, target, status: "ready" }));
      setNotice("\u5DF2\u66F4\u65B0\u672C\u7248\u672C\u7684\u8BBE\u8BA1\u76EE\u6807");
      notify();
    });
  }
  const check = checkState?.ref.id === doc?.id && checkState?.ref.revision === doc?.revision ? checkState : null;
  function refreshSource() {
    void run(async () => {
      const ref = reference(doc);
      setCheckState({ ref, kind: "pending", start: performance.now() });
      let result;
      try {
        result = await post("manual/refresh", { ...ref, edit: doc.edit });
        if (!result.reused) await load(currentProject, result, "\u7248\u672C\u5BF9\u6BD4");
      } catch (error2) {
        const uncertain = error2.name === "TimeoutError" || error2 instanceof TypeError;
        const label3 = result ? "\u5DF2\u4FDD\u5B58 r" + result.revision + "\uFF0C\u8F7D\u5165\u5931\u8D25" : uncertain ? "\u672A\u80FD\u786E\u8BA4\u5237\u65B0\u7ED3\u679C" : "\u5237\u65B0\u5931\u8D25";
        const detail2 = result || uncertain ? "\u8BF7\u5148\u70B9\u51FB\u5E95\u90E8\u300C\u91CD\u65B0\u8F7D\u5165\u300D\u6838\u5BF9\u6700\u65B0\u7248\u672C\u3002" + error2.message : error2.message;
        setCheckState({ ref, kind: "failed", label: label3, detail: detail2 });
        setError(label3 + " \xB7 \u8BF7\u67E5\u770B\u6807\u9898\u4E0B\u65B9\u7684\u8BE6\u60C5");
        if (result) notify();
        return;
      }
      const time5 = (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour12: false });
      const label2 = result.reused ? "\u5237\u65B0\u6210\u529F \xB7 \u65E0\u66F4\u65B0" : "\u5DF2\u66F4\u65B0 \xB7 r" + ref.revision + " \u2192 r" + result.revision;
      const detail = "\u5DF2\u6838\u5BF9 " + result.pages + " \u9875 \xB7 " + time5;
      setCheckState({ ref: reference(result), kind: result.reused ? "same" : "updated", label: label2, detail });
      setNotice(label2);
      if (!result.reused) notify();
    });
  }
  const readonly = !!doc && (!!doc.archived || !!lib?.archived || doc.revision !== doc.latest);
  function action2(kind2, extra) {
    void run(async () => {
      const result = await post("manual/" + kind2, { ...reference(doc), ...extra });
      if (kind2 === "execute") {
        setTab("AI \u8FDB\u5EA6");
        setNotice((result.branch ? "\u5DF2\u521B\u5EFA\u4F1A\u8BDD\u5206\u652F\uFF0C" : "") + "\u6267\u884C\u5DF2\u63D0\u4EA4 \xB7 " + result.runId);
      } else if (kind2 === "archive") {
        await load(currentProject);
        setNotice("\u4EFB\u52A1\u5DF2\u5F52\u6863\uFF0C\u53EF\u5728\u300C\u5DF2\u5F52\u6863\u300D\u67E5\u770B");
      } else {
        await load(currentProject, reference(doc), "\u8BBE\u8BA1\u8D44\u6599");
        selectBatch(result.batchId);
        setNotice("\u5DF2\u79FB\u9664\u8BBE\u8BA1\u7A3F\uFF0C\u4E0B\u6B21\u624B\u52A8\u6267\u884C\u5C06\u91CD\u65B0\u751F\u6210 UI Spec");
      }
      notify();
    });
  }
  const detailProps = { doc, api, post, notify, refresh, batchId, selectBatch, readonly, action: action2, busy };
  function content3() {
    if (tab === "\u8BBE\u8BA1\u8D44\u6599") return h21(Designs, { ...detailProps, recapture });
    if (tab === "AI \u8FDB\u5EA6") return h21("div", { className: "lb-stack" }, h21(ActivityHistory, { doc }), h21(SpecPanel, detailProps));
    if (tab === "\u624B\u52A8\u64CD\u4F5C") return readonly ? h21("small", null, "\u6B64\u7248\u672C\u5DF2\u9501\u5B9A") : h21(Manual, detailProps);
    return h21(Content, { doc, tab, busy: busy || readonly, select: selectTarget });
  }
  const projectName = lib?.projects.find((p) => p.id === currentProject)?.name;
  return h21(
    "div",
    { className: "lb" },
    h21("style", null, style + automationStyle + importStyle),
    lib && createPortal(h21(ProjectTree, {
      lib,
      doc,
      busy,
      search: search2,
      setSearch,
      create: (id) => {
        closeSidebar();
        open("import", id);
      },
      choose: (id, row5) => {
        if (row5) closeSidebar();
        if (id !== currentProject || row5 && row5.id !== doc?.id) navigate(id, row5, tabs[0], lib.archived);
      }
    }), sidebar),
    h21(
      "header",
      null,
      mark(),
      h21("strong", null, "workshop"),
      projectName && h21("span", { className: "ws-current-project lb-truncate", title: projectName }, projectName),
      h21("div", { className: "lb-grow" }),
      currentProject && button(lib.archived ? "\u8FD4\u56DE\u9700\u6C42\u5E93" : "\u5DF2\u5F52\u6863", () => navigate(currentProject, null, tabs[0], !lib.archived), "lb-quiet", { disabled: busy }),
      currentProject && button("\u9879\u76EE\u8BBE\u7F6E", () => open("settings"), "lb-quiet", { disabled: busy }),
      currentProject && button("\u5BFC\u5165\u9879\u76EE", () => open("bring"), "lb-quiet", { disabled: busy }),
      lib && button("\u8FD0\u884C\u76D1\u63A7", () => {
        focus("");
        open("monitor");
      }, "lb-quiet"),
      lib && button("\u73AF\u5883\u68C0\u67E5", () => open("check"), "lb-quiet")
    ),
    !lib ? h21("div", { className: "lb-empty" }, error ? button("\u91CD\u8BD5", () => navigate()) : "\u6B63\u5728\u8BFB\u53D6\u9700\u6C42\u5E93\u2026") : lib.archived && !lib.documents.length ? h21("div", { className: "lb-empty" }, "\u6682\u65E0\u5F52\u6863\u4EFB\u52A1") : !lib.archived && !lib.documents.length ? h21(Empty, { hasProject: !!currentProject, open }) : h21(
      "div",
      { className: "lb-grid" },
      doc ? h21(
        "section",
        { className: "lb-desk" },
        h21(
          "div",
          { className: "lb-title" },
          lib.archived && h21(
            "div",
            { className: "lb-row" },
            h21("strong", null, "\u5DF2\u5F52\u6863 \xB7 \u53EA\u8BFB"),
            h21(
              "select",
              { "aria-label": "\u5F52\u6863\u4EFB\u52A1", value: doc.id, disabled: busy, onChange: (e) => navigate(currentProject, { id: e.target.value }, tabs[0], true) },
              lib.documents.map((a) => h21("option", { key: a.id, value: a.id }, a.title + " \xB7 " + date(a.archived)))
            )
          ),
          h21(
            "div",
            { className: "lb-row" },
            h21("h1", { className: "lb-grow" }, doc.title),
            h21(
              "select",
              {
                "aria-label": "\u9700\u6C42\u7248\u672C",
                value: doc.revision,
                disabled: busy,
                onChange: (e) => navigate(currentProject, { id: doc.id, revision: Number(e.target.value) }, tab, !!lib.archived)
              },
              Array.from({ length: doc.latest }, (_, i) => h21("option", { key: i, value: doc.latest - i }, "r" + (doc.latest - i) + (i ? "" : " \xB7 \u6700\u65B0")))
            ),
            !readonly && button("\u6DFB\u52A0\u65B0\u7248\u672C", () => open("update"), "", { disabled: busy }),
            !readonly && doc.sourceUrl && refreshButton(check, refreshSource, busy)
          ),
          h21(RefreshStatus, { state: readonly ? null : check, created: doc.created }),
          h21("nav", { "aria-label": "\u9700\u6C42\u8BE6\u60C5" }, tabs.filter((t) => !readonly || t !== "\u624B\u52A8\u64CD\u4F5C").map((name) => button(name, () => setTab(name), "lb-tab", {
            key: name,
            "aria-pressed": tab === name
          })))
        ),
        h21(
          "div",
          { className: "lb-body", key: doc.id + ":" + doc.revision + ":" + tab },
          content3()
        )
      ) : h21("div", { className: "lb-empty" }, "\u9009\u62E9\u9700\u6C42\u67E5\u770B\u8BE6\u60C5")
    ),
    h21(
      "div",
      { className: "lb-state lb-row" },
      h21(
        "span",
        { className: "lb-grow " + (error ? "lb-error" : "lb-muted"), role: "status" },
        error || notice || (busy ? "\u6B63\u5728\u540C\u6B65\u2026" : "workshop 1.9.0 alpha.36 \xB7 \u5F53\u524D\u4E3B\u673A")
      ),
      lib && button("\u91CD\u65B0\u8F7D\u5165", () => navigate(currentProject, doc && { id: doc.id }, tab, !!lib.archived), "lb-quiet", { disabled: busy })
    ),
    mode === "monitor" && createPortal(h21(RunMonitor, { initial: focusRun, close: () => open("") }), document.body),
    mode === "check" && h21(Check, { key: currentProject, figmaTarget: doc?.project === currentProject ? doc.links?.selected || doc.target : "", bridge, project: currentProject, projectName: lib.projects.find((p) => p.id === currentProject)?.name, settings: () => open("settings"), close: () => open("") }),
    mode === "settings" && h21(ProjectSettings, {
      project: currentProject,
      api,
      post,
      close: () => open(""),
      saved: (config) => {
        setLib((old) => ({ ...old, projects: old.projects.map((p) => p.id === config.project ? { ...p, name: config.name } : p) }));
        open("");
        notify();
        setNotice("\u9879\u76EE\u8BBE\u7F6E\u5DF2\u4FDD\u5B58");
      },
      jump: (r) => {
        focus(r.runId);
        open("monitor");
      }
    }),
    mode === "bring" && h21(ImportProject, {
      api,
      post,
      FilePicker,
      close: () => open(""),
      empty: () => open("project"),
      complete: async (result) => {
        await load(result.id);
        setSearch("");
        open("");
        notify();
        setNotice(result.reused ? "\u5DF2\u6253\u5F00\u539F\u9879\u76EE" : "\u5DF2\u5BFC\u5165 " + result.name + " \xB7 \u5DF2\u7ED1\u5B9A Agent \u5DE5\u7A0B");
      }
    }),
    mode === "import" && currentProject && h21(NewRequirement, { project: newProject || currentProject, projects: lib.projects, submit: launch, busy, error, close: () => open("") }),
    mode && !(mode === "import" && currentProject) && !["monitor", "check", "settings", "bring"].includes(mode) && h21(Modal, { mode, doc, submit, error, busy, project: currentProject, close: () => open("") })
  );
}
function apply(ctx) {
  const bridge = createBridge();
  ctx.effect(() => {
    let live = true;
    if (globalThis.chrome?.runtime?.sendMessage) void api("extension").then((info) => {
      if (live && info.reconnect?.includes(location.origin) && !bridge.snapshot().connected)
        return bridge.connect(info.id, info.publicKey, true);
    }).catch(() => {
    });
    return () => {
      live = false;
    };
  });
  ctx.effect(() => {
    const label2 = document.createElement("style");
    label2.textContent = '.fx-nav-item[data-nav="workshop"] .fx-nav-item-label {font: 500 10px Arial, sans-serif}';
    document.head.append(label2);
    const stopAI = monitorAI();
    const dispose = monitorCaptures();
    return () => {
      stopAI();
      dispose();
      bridge.stop();
      label2.remove();
    };
  });
  ctx.shell.registerPage({
    id: "workshop",
    label: "workshop",
    sidebar: true,
    order: 24,
    icon: "\u25EB",
    iconPath: "M3 6h13v15H3zM8 6V3h13v15h-5M6 16l4-4 3 3"
  }, ({ sidebar, closeSidebar }) => {
    const node2 = document.createElement("div");
    node2.style.display = "contents";
    const root = createRoot3(node2);
    root.render(h21(Workbench, { storage: ctx.storage, sidebar, closeSidebar, bridge, FilePicker: ctx.get?.("filePicker") }));
    return { node: node2, dispose: () => root.unmount() };
  });
}
export {
  apply,
  inject
};
