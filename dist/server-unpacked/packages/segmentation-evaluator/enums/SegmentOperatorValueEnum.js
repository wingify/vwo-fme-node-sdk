"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SegmentOperatorValueEnum = void 0;
/**
 * Copyright 2024-2026 Wingify Software Pvt. Ltd.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
var SegmentOperatorValueEnum;
(function (SegmentOperatorValueEnum) {
    SegmentOperatorValueEnum["AND"] = "and";
    SegmentOperatorValueEnum["NOT"] = "not";
    SegmentOperatorValueEnum["OR"] = "or";
    SegmentOperatorValueEnum["CUSTOM_VARIABLE"] = "custom_variable";
    SegmentOperatorValueEnum["CUSTOM_ATTRIBUTE"] = "custom_attribute";
    SegmentOperatorValueEnum["USER"] = "user";
    SegmentOperatorValueEnum["COUNTRY"] = "country";
    SegmentOperatorValueEnum["REGION"] = "region";
    SegmentOperatorValueEnum["CITY"] = "city";
    SegmentOperatorValueEnum["OPERATING_SYSTEM"] = "os";
    SegmentOperatorValueEnum["DEVICE_TYPE"] = "device_type";
    SegmentOperatorValueEnum["DEVICE"] = "device";
    SegmentOperatorValueEnum["BROWSER_AGENT"] = "browser_string";
    SegmentOperatorValueEnum["UA"] = "ua";
    SegmentOperatorValueEnum["FEATURE_ID"] = "featureId";
    SegmentOperatorValueEnum["IP"] = "ip_address";
    SegmentOperatorValueEnum["BROWSER_VERSION"] = "browser_version";
    SegmentOperatorValueEnum["OS_VERSION"] = "os_version";
    // Pre-segment on Web Testing campaign/variation assignment.
    SegmentOperatorValueEnum["WEB_CAMPAIGN_VARIATION"] = "campaignVariation";
})(SegmentOperatorValueEnum || (exports.SegmentOperatorValueEnum = SegmentOperatorValueEnum = {}));
//# sourceMappingURL=SegmentOperatorValueEnum.js.map