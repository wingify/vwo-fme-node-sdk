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
import { AliasingUtil } from './AliasingUtil.js';
import { ErrorLogMessagesEnum } from '../enums/log-messages/index.js';
import { isString } from './DataTypeUtil.js';
import { buildMessage } from './LogMessageUtil.js';
import { getUUID, isWebUuid } from './UuidUtil.js';
export async function getUserId(userId, isAliasingEnabled, serviceContainer) {
    if (isAliasingEnabled) {
        if (serviceContainer.getSettingsService().isGatewayServiceProvided) {
            // lets call getAlias here and return the alias id
            const alias = await AliasingUtil.getAlias(userId, serviceContainer);
            // Backend returns array of results, find the matching one
            const result = alias.find((item) => item.aliasId === userId);
            const resolvedUserId = result?.userId || userId;
            const accountId = serviceContainer.getSettingsService().accountId?.toString();
            // A web UUID is used as-is. Otherwise derive the same UUID the API uses after aliasing.
            const userUuid = serviceContainer.getSettings()?.getIsWebConnectivityEnabled() !== false && isWebUuid(String(resolvedUserId))
                ? String(resolvedUserId)
                : isString(accountId) && accountId.length > 0
                    ? getUUID(String(resolvedUserId), accountId)
                    : undefined;
            serviceContainer.getLogManager().infoLog('ALIAS_ENABLED', { userId: resolvedUserId }, { uuid: userUuid });
            return resolvedUserId;
        }
        else {
            serviceContainer.getLogManager().error(buildMessage(ErrorLogMessagesEnum.INVALID_GATEWAY_URL));
            return userId;
        }
    }
    else {
        return userId;
    }
}
//# sourceMappingURL=UserIdUtil.js.map