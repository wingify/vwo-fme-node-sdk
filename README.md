# VWO Feature Management and Experimentation SDK for Node.js and JavaScript(Browser)

[![npm version](https://img.shields.io/npm/v/vwo-fme-node-sdk?style=for-the-badge&color=grey&logo=npm)](https://www.npmjs.com/package/vwo-fme-node-sdk)
[![License](https://img.shields.io/github/license/wingify/vwo-fme-node-sdk?style=for-the-badge&color=blue)](http://www.apache.org/licenses/LICENSE-2.0)
[](http://img.badgesize.io/wingify/vwo-fme-node-sdk/master/dist/client/vwo-fme-javascript-sdk.min.js?compression=gzip&color=blue&style=for-the-badge)

[![CI](https://img.shields.io/github/actions/workflow/status/wingify/vwo-fme-node-sdk/main.yml?style=for-the-badge&logo=github)](https://github.com/wingify/vwo-fme-node-sdk/actions?query=workflow%3ACI)
[![codecov](https://img.shields.io/codecov/c/github/wingify/vwo-fme-node-sdk?token=813UYYMWGM&style=for-the-badge&logo=codecov)](https://codecov.io/gh/wingify/vwo-fme-node-sdk)
![](http://img.badgesize.io/wingify/vwo-fme-node-sdk/master/dist/client/vwo-fme-javascript-sdk.min.js?compression=gzip&color=blue)

## Overview

The **VWO Feature Management and Experimentation SDK** (VWO FME Node SDK) enables Node.js and JavaScript developers to integrate feature flagging and experimentation into their applications. This SDK provides full control over feature rollout, A/B testing, and event tracking, allowing teams to manage features dynamically and gain insights into user behavior.

## Requirements

- **Node.js v12 or later**

## Installation

Install the SDK via [**npm**](https://npmjs.com/package/vwo-fme-node-sdk) or [**yarn**](https://classic.yarnpkg.com/en/package/vwo-fme-node-sdk):

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```bash
# via npm
npm install vwo-fme-node-sdk --save

# via yarn
yarn add vwo-fme-node-sdk
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```bash
# via npm
npm install wingify-fme-node-sdk --save

# via yarn
yarn add wingify-fme-node-sdk
```

</details>

## Basic Usage Example

The following example demonstrates initializing the SDK with a VWO account ID and SDK key, setting a user context, checking if a feature flag is enabled, and tracking a custom event.

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const { init } = require('vwo-fme-node-sdk');

// Initialize VWO client
(async function () {
  const vwoClient = await init({
    accountId: '123456',
    sdkKey: '32-alpha-numeric-sdk-key',
  });

  // Check if feature is enabled for user
  const userContext = { id: 'unique_user_id' };
  const feature = await vwoClient.getFlag('feature_key', userContext);

  if (feature.isEnabled()) {
    console.log('Feature is enabled!');

    // Get feature variable
    const value = feature.getVariable('feature_variable', 'default_value');
    console.log('Variable value:', value);
  }

  // Track an event
  vwoClient.trackEvent('event_name', userContext);
})();
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const { init } = require('wingify-fme-node-sdk');

// Initialize Wingify client
(async function () {
  const wingifyClient = await init({
    accountId: '123456',
    sdkKey: '32-alpha-numeric-sdk-key',
  });

  // Check if feature is enabled for user
  const userContext = { id: 'unique_user_id' };
  const feature = await wingifyClient.getFlag('feature_key', userContext);

  if (feature.isEnabled()) {
    console.log('Feature is enabled!');

    // Get feature variable
    const value = feature.getVariable('feature_variable', 'default_value');
    console.log('Variable value:', value);
  }

  // Track an event
  wingifyClient.trackEvent('event_name', userContext);
})();
```

</details>

The SDK includes TypeScript type definitions for better type safety and IDE support. Here's how to use the SDK with TypeScript:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```typescript
import { init, IVWOClient, IVWOOptions, Flag } from 'vwo-fme-node-sdk';
// Example of using IVWOOptions for type-safe configuration
const options: IVWOOptions = {
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
};

// Example of using IVWOClient for type-safe client usage
const vwoClient: IVWOClient = await init(options);

// Example of using Flag interface for type-safe flag handling
const flag: Flag = await vwoClient.getFlag('feature-key', { id: 'user-123' });
const isEnabled: boolean = flag.isEnabled();

const stringVariable: string = flag.getVariable('variable_key', 'default_value');
const booleanVariable: boolean = flag.getVariable('variable_key', true);
const numberVariable: number = flag.getVariable('variable_key', 10);
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```typescript
import { init, IWingifyClient, IWingifyOptions, Flag } from 'wingify-fme-node-sdk';
// Example of using IWingifyOptions for type-safe configuration
const options: IWingifyOptions = {
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
};

// Example of using IWingifyClient for type-safe client usage
const wingifyClient: IWingifyClient = await init(options);

// Example of using Flag interface for type-safe flag handling
const flag: Flag = await wingifyClient.getFlag('feature-key', { id: 'user-123' });
const isEnabled: boolean = flag.isEnabled();

const stringVariable: string = flag.getVariable('variable_key', 'default_value');
const booleanVariable: boolean = flag.getVariable('variable_key', true);
const numberVariable: number = flag.getVariable('variable_key', 10);
```

</details>

## Advanced Configuration Options

To customize the SDK further, additional parameters can be passed to the `init()` API. Here's a table describing each option:

| **Parameter**                | **Description**                                                                                                                                                                                                                                                                                    | **Required** | **Type** | **Example**                                   |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | -------- | --------------------------------------------- |
| `accountId`                  | VWO Account ID for authentication.                                                                                                                                                                                                                                                                 | Yes          | String   | `'123456'`                                    |
| `sdkKey`                     | SDK key corresponding to the specific environment to initialize the VWO SDK Client. You can get this key from VWO Application.                                                                                                                                                                     | Yes          | String   | `'32-alpha-numeric-sdk-key'`                  |
| `pollInterval`               | Time interval for fetching updates from VWO servers (in milliseconds).                                                                                                                                                                                                                             | No           | Number   | `60000`                                       |
| `gatewayService`             | An object representing configuration for integrating VWO Gateway Service.                                                                                                                                                                                                                          | No           | Object   | see [Gateway](#gateway) section               |
| `storage`                    | Custom storage connector for persisting user decisions and campaign data.                                                                                                                                                                                                                          | No           | Object   | See [Storage](#storage) section               |
| `browserConfig`              | Browser-specific configuration, including network transport mode and browser storage options.                                                                                                                                                                                                      | No           | Object   | See [Browser Config](#browser-config) section |
| `logger`                     | Toggle log levels for more insights or for debugging purposes. You can also customize your own transport in order to have better control over log messages.                                                                                                                                        | No           | Object   | See [Logger](#logger) section                 |
| `shouldWaitForTrackingCalls` | Ensures tracking calls complete before resolving promises, useful for edge computing environments like Cloudflare Workers                                                                                                                                                                          | No           | Boolean  | `true`                                        |
| `integrations`               | A callback function that receives data which can be pushed to any external tool that you need to integrate with.                                                                                                                                                                                   | No           | Object   | See [Integrations](#integrations)             |
| `batchEventData`             | Configuration for batch event processing to optimize network requests                                                                                                                                                                                                                              | No           | Object   | See [Batch Events](#batch-events) section     |
| `retryConfig`                | Configuration for network request retry behavior and exponential backoff strategy                                                                                                                                                                                                                  | No           | Object   | See [Retry Config](#retry-config) section     |
| `httpsAgentConfig`           | Node.js HTTPS agent configuration for controlling keep-alive, socket pool size, and timeouts                                                                                                                                                                                                       | No           | Object   | See [HTTPS Agent Config](#https-agent-config) |
| `edgeConfig`                 | Configuration for edge/serverless environment optimizations (e.g., Cloudflare Workers)                                                                                                                                                                                                             | No           | Object   | See [Edge Config](#edge-config) section       |
| `isPulsePreSegmentEnabled`   | JavaScript SDK only. Not applicable to the Node SDK. Enables Pulse survey pre-segmentation (`getFlag`) using the SmartCode `_vwo_uuid` cookie and survey activity from `localStorage`. When `true`, `trackEvent` and `setAttribute` may also adopt `_vwo_uuid` as `context.id` if `id` is omitted. | No           | Boolean  | `true`                                        |
| `onStatus`                   | Callback for SDK start and stop updates. Each update is a name from `SdkStatusCodeEnum`.                                                                                                                                                                                                           | No           | Function | See [SDK Status](#sdk-status) section         |

Refer to the [official VWO documentation](https://developers.vwo.com/v2/docs/fme-node-install) for additional parameter details.

### SDK Status

Pass `onStatus` to `init()` to hear when the SDK starts, stops, or is turned off. You get `SDK_INITIALIZING`, then `SDK_INITIALIZED` if ready, or `SDK_INIT_FAILED` if start failed. If start failed, `init()` still returns the client, as it did before. Panic mode sends `SDK_TURNED_OFF`, then `SDK_INITIALIZED` when panic clears. The same callback gets `SDK_SHUTTING_DOWN`, then `SDK_SHUTDOWN` or `SDK_SHUTDOWN_FAILED` when you call `shutdown()`. `shutdown()` resolves on `SDK_SHUTDOWN_FAILED` and reports that status through `onStatus` and `getStatus()`.

Call `getStatus()` any time to read the current status. After a good start it stays `SDK_INITIALIZED` until shutdown.

Example usage:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const { init, SdkStatusCodeEnum } = require('vwo-fme-node-sdk');

(async function () {
  const vwoClient = await init({
    accountId: '123456',
    sdkKey: '32-alpha-numeric-sdk-key',
    onStatus: (status) => {
      console.log(status);
      // SDK_INITIALIZING, SDK_INITIALIZED, SDK_TURNED_OFF, SDK_SHUTTING_DOWN, SDK_SHUTDOWN
    },
  });

  const status = await vwoClient.getStatus();
  console.log(status === SdkStatusCodeEnum.SDK_INITIALIZED); // true

  await vwoClient.shutdown();
})();
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const { init, SdkStatusCodeEnum } = require('wingify-fme-node-sdk');

(async function () {
  const wingifyClient = await init({
    accountId: '123456',
    sdkKey: '32-alpha-numeric-sdk-key',
    onStatus: (status) => {
      console.log(status);
      // SDK_INITIALIZING, SDK_INITIALIZED, SDK_TURNED_OFF, SDK_SHUTTING_DOWN, SDK_SHUTDOWN
    },
  });

  const status = await wingifyClient.getStatus();
  console.log(status === SdkStatusCodeEnum.SDK_INITIALIZED); // true

  await wingifyClient.shutdown();
})();
```

</details>

### User Context

The `context` object uniquely identifies users and is crucial for consistent feature rollouts. A typical `context` includes an `id` for identifying the user. It can also include other attributes that can be used for targeting and segmentation, such as `customVariables`, `customAttributes`, `userAgent` and `ipAddress`.

`customAttributes` are matched by the `custom_attribute` operator in campaign, feature, and holdout segments, with the same operators as custom variables. When campaign pre-segmentation passes, the campaign has no segment, or the user is forced to a variation, every pair is included on the variation-shown event so VWO reports can be segmented on those values. Holdout impressions include every custom attribute for both in holdout and not in holdout, because both counts appear in reports. Impact analysis impressions include every custom attribute for both Flag On and Flag Off, because both groups are counted. If the same key is also in `customVariables`, the custom variable value is sent.

#### Parameters Table

The following table explains all the parameters in the `context` object:

| **Parameter**      | **Description**                                                                                             | **Required** | **Type** | **Example**                       |
| ------------------ | ----------------------------------------------------------------------------------------------------------- | ------------ | -------- | --------------------------------- |
| `id`               | Unique identifier for the user.                                                                             | Yes          | String   | `'unique_user_id'`                |
| `customVariables`  | Custom variables for targeting.                                                                             | No           | Object   | `{ age: 25, location: 'US' }`     |
| `customAttributes` | Custom attributes for targeting. See [User Context](#user-context).                                         | No           | Object   | `{ plan: 'gold' }`                |
| `userAgent`        | User agent string for identifying the user's browser and operating system.                                  | No           | String   | `'Mozilla/5.0 ... Safari/537.36'` |
| `ipAddress`        | IP address of the user.                                                                                     | No           | String   | `'1.1.1.1'`                       |
| `bucketingSeed`    | Custom string used for bucketing instead of user `id`. See [Custom Bucketing Seed](#custom-bucketing-seed). | No           | String   | `'company-abc'`                   |

#### Example

```javascript
const userContext = {
  id: 'unique_user_id',
  customVariables: { age: 25, location: 'US' },
  customAttributes: { plan: 'gold' },
  userAgent:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  ipAddress: '1.1.1.1',
};
```

### Session Management

The SDK provides automatic session management capabilities to enable seamless integration with VWO's web client testing campaigns. Session IDs are automatically generated and managed to connect server-side feature flag decisions with client-side user sessions.

#### Automatic Session ID Generation

Session IDs are automatically generated using Unix timestamps when not explicitly provided in the context. This ensures consistent session tracking across all feature flag evaluations and event tracking.

#### Session ID Access

You can access and manage session IDs through the following methods:

- **Get Session ID from Flag**: Use `flag.getSessionId()` to retrieve the session ID used for a specific feature flag evaluation
- **Set Custom Session ID**: Include `sessionId` in your context object to use a custom session ID (useful for matching web client sessions)

#### Example Usage

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
// Session ID is automatically generated if not provided
const context = { id: 'user-123' };
const flag = await vwoClient.getFlag('feature-key', context);

// Access the session ID to pass to web client for session recording
const sessionId = flag.getSessionId();
console.log('Session ID for web client:', sessionId);
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
// Session ID is automatically generated if not provided
const context = { id: 'user-123' };
const flag = await wingifyClient.getFlag('feature-key', context);

// Access the session ID to pass to web client for session recording
const sessionId = flag.getSessionId();
console.log('Session ID for web client:', sessionId);
```

</details>

You can also explicitly set a session ID to match web client session

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const context = {
  id: 'user-123',
  sessionId: 1697123456, // Custom session ID matching web client
};
const flag = await vwoClient.getFlag('feature-key', context);
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const context = {
  id: 'user-123',
  sessionId: 1697123456, // Custom session ID matching web client
};
const flag = await wingifyClient.getFlag('feature-key', context);
```

</details>

This enhancement enables seamless integration between server-side feature flag decisions and client-side session recording, allowing for comprehensive user behavior analysis across both server and client environments.

### Basic Feature Flagging

Feature Flags serve as the foundation for all testing, personalization, and rollout rules within FME.
To implement a feature flag, first use the `getFlag` API to retrieve the flag configuration.
The `getFlag` API provides a simple way to check if a feature is enabled for a specific user and access its variables. It returns a feature flag object that contains methods for checking the feature's status and retrieving any associated variables.

| Parameter    | Description                                                      | Required | Type   | Example              |
| ------------ | ---------------------------------------------------------------- | -------- | ------ | -------------------- |
| `featureKey` | Unique identifier of the feature flag                            | Yes      | String | `'new_checkout'`     |
| `context`    | Object containing user identification and contextual information | Yes      | Object | `{ id: 'user_123' }` |

Example usage:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const featureFlag = await vwoClient.getFlag('feature_key', { id: 'unique_user_id' });
const isEnabled = featureFlag.isEnabled();

if (isEnabled) {
  console.log('Feature is enabled!');

  // Get and use feature variable with type safety
  const variableValue = featureFlag.getVariable('feature_variable', 'default_value');
  console.log('Variable value:', variableValue);
} else {
  console.log('Feature is not enabled!');
}
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const featureFlag = await wingifyClient.getFlag('feature_key', { id: 'unique_user_id' });
const isEnabled = featureFlag.isEnabled();

if (isEnabled) {
  console.log('Feature is enabled!');

  // Get and use feature variable with type safety
  const variableValue = featureFlag.getVariable('feature_variable', 'default_value');
  console.log('Variable value:', variableValue);
} else {
  console.log('Feature is not enabled!');
}
```

</details>

### Evalute Multiple Feature Flags

To evaluate several feature flags for the same user in a single call, use the `getFlags` API (available from SDK version 1.75.0).
It runs the same evaluation as `getFlag` for each requested key and returns an object keyed by feature key, where each value is a feature flag object with the same methods (`isEnabled()`, `getVariable()`, `getVariables()`).

| Parameter   | Description                                                                                   | Required | Type                    | Example                         |
| ----------- | --------------------------------------------------------------------------------------------- | -------- | ----------------------- | ------------------------------- |
| `flagNames` | List of feature keys to evaluate. Pass `null` or an empty array to evaluate all feature flags | Yes      | Array of Strings / null | `['new_checkout', 'dark_mode']` |
| `context`   | Object containing user identification and contextual information                              | Yes      | Object                  | `{ id: 'user_123' }`            |

Things to know about `getFlags`:

- Duplicate feature keys are evaluated only once.
- Every requested key is present in the result. Unknown keys, or keys that fail to evaluate, are returned as disabled flags (`isEnabled()` returns `false`), so you can safely access any requested key.
- Impression and tracking calls are sent for each evaluated flag, the same as with `getFlag`.
- Flags that belong to the same Mutually Exclusive Group are evaluated together, so the group's decision stays consistent within one call.

Example usage:

<details>
<summary>VWO (SDK version &gt;= 1.75.0)</summary>

```javascript
const userContext = { id: 'unique_user_id' };

// Evaluate specific feature flags
const flags = await vwoClient.getFlags(['feature_key_1', 'feature_key_2'], userContext);

if (flags['feature_key_1'].isEnabled()) {
  console.log('Feature 1 is enabled!');

  const variableValue = flags['feature_key_1'].getVariable('feature_variable', 'default_value');
  console.log('Variable value:', variableValue);
}

console.log('Feature 2 variables:', flags['feature_key_2'].getVariables());

// Evaluate all feature flags configured in the account
const allFlags = await vwoClient.getFlags(null, userContext);

Object.entries(allFlags).forEach(([featureKey, flag]) => {
  console.log(`${featureKey}: ${flag.isEnabled() ? 'enabled' : 'disabled'}`);
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.75.0) — recommended</summary>

```javascript
const userContext = { id: 'unique_user_id' };

// Evaluate specific feature flags
const flags = await wingifyClient.getFlags(['feature_key_1', 'feature_key_2'], userContext);

if (flags['feature_key_1'].isEnabled()) {
  console.log('Feature 1 is enabled!');

  const variableValue = flags['feature_key_1'].getVariable('feature_variable', 'default_value');
  console.log('Variable value:', variableValue);
}

console.log('Feature 2 variables:', flags['feature_key_2'].getVariables());

// Evaluate all feature flags configured in the account
const allFlags = await wingifyClient.getFlags(null, userContext);

Object.entries(allFlags).forEach(([featureKey, flag]) => {
  console.log(`${featureKey}: ${flag.isEnabled() ? 'enabled' : 'disabled'}`);
});
```

</details>

### Custom Event Tracking

Feature flags can be enhanced with connected metrics to track key performance indicators (KPIs) for your features. These metrics help measure the effectiveness of your testing rules by comparing control versus variation performance, and evaluate the impact of personalization and rollout campaigns. Use the `trackEvent` API to track custom events like conversions, user interactions, and other important metrics:

| Parameter         | Description                                                            | Required | Type   | Example                |
| ----------------- | ---------------------------------------------------------------------- | -------- | ------ | ---------------------- |
| `eventName`       | Name of the event you want to track                                    | Yes      | String | `'purchase_completed'` |
| `context`         | Object containing user identification and other contextual information | Yes      | Object | `{ id: 'user_123' }`   |
| `eventProperties` | Additional properties/metadata associated with the event               | No       | Object | `{ amount: 49.99 }`    |

Example usage:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
vwoClient.trackEvent('event_name', { id: 'unique_user_id' }, { amount: 49.99 });
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
wingifyClient.trackEvent('event_name', { id: 'unique_user_id' }, { amount: 49.99 });
```

</details>

See [Tracking Conversions](https://developers.vwo.com/v2/docs/fme-node-metrics#usage) documentation for more information.

### Pushing Attributes

User attributes provide rich contextual information about users, enabling powerful personalization. The `setAttribute` method provides a simple way to associate these attributes with users in VWO for advanced segmentation. Here's what you need to know about the method parameters:

| Parameter        | Description                                                            | Required | Type   | Example                 |
| ---------------- | ---------------------------------------------------------------------- | -------- | ------ | ----------------------- |
| `attributeKey`   | The unique identifier/name of the attribute you want to set            | Yes      | String | `'plan_type'`           |
| `attributeValue` | The value to be assigned to the attribute                              | Yes      | Any    | `'premium'`, `25`, etc. |
| `context`        | Object containing user identification and other contextual information | Yes      | Object | `{ id: 'user_123' }`    |

Example usage:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
vwoClient.setAttribute('attribute_name', 'attribute_value', { id: 'unique_user_id' });
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
wingifyClient.setAttribute('attribute_name', 'attribute_value', { id: 'unique_user_id' });
```

</details>

See [Pushing Attributes](https://developers.vwo.com/v2/docs/fme-node-attributes#usage) documentation for additional information.

### Polling Interval Adjustment

The `pollInterval` is an optional parameter that allows the SDK to automatically fetch and update settings from the VWO server at specified intervals. The polling interval can be configured in three ways:

1. Set via SDK options: If `pollInterval` is specified in the initialization options (must be >= 1000 milliseconds), that interval will be used
2. VWO Application Settings: If configured in your VWO application settings, that interval will be used
3. Default Fallback: If neither of the above is set, a 10 minute (600,000 milliseconds) polling interval is used

Setting this parameter ensures your application always uses the latest configuration by periodically checking for and applying any updates.

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  pollInterval: 60000,
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  pollInterval: 60000,
});
```

</details>

### Gateway

The VWO FME Gateway Service is an optional but powerful component that enhances VWO's Feature Management and Experimentation (FME) SDKs. It acts as a critical intermediary for pre-segmentation capabilities based on user location and user agent (UA). By deploying this service within your infrastructure, you benefit from minimal latency and strengthened security for all FME operations.

#### Why Use a Gateway?

The Gateway Service is required in the following scenarios:

- When using pre-segmentation features based on user location or user agent.
- For applications requiring advanced targeting capabilities.
- It's mandatory when using any thin-client SDK (e.g., Go).

#### How to Use the Gateway

The gateway can be customized by passing the `gatewayService` parameter in the `init` configuration.

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  gatewayService: {
    url: 'https://custom.gateway.com',
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  gatewayService: {
    url: 'https://custom.gateway.com',
  },
});
```

</details>

Refer to the [Gateway Documentation](https://developers.vwo.com/v2/docs/gateway-service) for further details.

### User Aliasing

User aliasing lets you associate an existing user ID with an alternate ID (alias) so future evaluations and tracking use a unified identity across systems.

Requirements:

- Gateway must be configured.
- Aliasing must be enabled during initialization: `isAliasingEnabled: true`

Initialization example:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  isAliasingEnabled: true,
  gatewayService: { url: 'https://custom.gateway.com' },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  isAliasingEnabled: true,
  gatewayService: { url: 'https://custom.gateway.com' },
});
```

</details>

Usage examples:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
// Using context object
const success1 = await vwoClient.setAlias({ id: 'user-123' }, 'alias-abc');

// Using direct userId
const success2 = await vwoClient.setAlias('user-123', 'alias-abc');
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
// Using context object
const success1 = await wingifyClient.setAlias({ id: 'user-123' }, 'alias-abc');

// Using direct userId
const success2 = await wingifyClient.setAlias('user-123', 'alias-abc');
```

</details>

Behavior and validations:

- Returns `true` on success, `false` otherwise
- Requires aliasing to be enabled and gateway configured
- `aliasId` must be a non-empty string (not an array); it is trimmed before use
- For context usage, `context.id` must be a non-empty string (not an array); it is trimmed before use
- `userId` and `aliasId` cannot be the same

### Custom Bucketing Seed

By default, the SDK uses the user `id` to determine which variation a user receives. The `bucketingSeed` option in the context lets you override this with a shared identifier (e.g., a company ID), so all users sharing the same seed are bucketed into the same variation.

| **Parameter**   | **Description**                                         | **Required** | **Type** | **Example**     |
| --------------- | ------------------------------------------------------- | ------------ | -------- | --------------- |
| `bucketingSeed` | A custom string used for bucketing instead of user `id` | No           | String   | `'company-abc'` |

#### Example Usage

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
// All employees of company-abc will get the same variation
const context = {
  id: 'employee-123',
  bucketingSeed: 'company-abc',
};
const flag = await vwoClient.getFlag('feature-key', context);
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
// All employees of company-abc will get the same variation
const context = {
  id: 'employee-123',
  bucketingSeed: 'company-abc',
};
const flag = await wingifyClient.getFlag('feature-key', context);
```

</details>

### Storage

The SDK operates in a stateless mode by default, meaning each `getFlag` call triggers a fresh evaluation of the flag against the current user context.

To optimize performance and maintain consistency, you can implement a custom storage mechanism by passing a `storage` parameter during initialization. This allows you to persist feature flag decisions in your preferred database system (like Redis, MongoDB, or any other data store).

Key benefits of implementing storage:

- Improved performance by caching decisions
- Consistent user experience across sessions
- Reduced load on your application

The storage mechanism ensures that once a decision is made for a user, it remains consistent even if campaign settings are modified in the VWO Application. This is particularly useful for maintaining a stable user experience during A/B tests and feature rollouts.

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
class StorageConnector extends StorageConnector {
  constructor() {
    super();
  }

  /**
   * Get data from storage
   * @param {string} featureKey
   * @param {string} userId
   * @returns {Promise<Object>}
   */
  async get(featureKey, userId) {
    // return await data (based on featureKey and userId)
  }

  /**
   * Set data in storage
   * @param {object} data
   */
  async set(data) {
    // Set data corresponding to a featureKey and user ID
    // Use data.featureKey and data.userId to store the above data for a specific feature and a user
  }
}

const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  storage: StorageConnector,
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
class StorageConnector extends StorageConnector {
  constructor() {
    super();
  }

  /**
   * Get data from storage
   * @param {string} featureKey
   * @param {string} userId
   * @returns {Promise<Object>}
   */
  async get(featureKey, userId) {
    // return await data (based on featureKey and userId)
  }

  /**
   * Set data in storage
   * @param {object} data
   */
  async set(data) {
    // Set data corresponding to a featureKey and user ID
    // Use data.featureKey and data.userId to store the above data for a specific feature and a user
  }
}

const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  storage: StorageConnector,
});
```

</details>

### Browser Config

In browser environments, the SDK automatically uses `localStorage` to persist user data and `navigator.sendBeacon` to send tracking events (with XHR fallback). You can customize this behavior using the `browserConfig` option, which exposes both `networkTransportMode` and `clientStorage`:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  browserConfig: {
    // Control how tracking calls are sent from the browser
    // 'sendBeacon' (default) uses navigator.sendBeacon with XHR fallback
    // 'xhr' forces XHR for all tracking requests including retry functionality
    networkTransportMode: 'sendBeacon',

    // Configure browser storage behavior
    clientStorage: {
      key: 'vwo_data', // defaults to vwo_fme_data
      provider: sessionStorage, // defaults to localStorage
      isDisabled: false, // defaults to false, set to true to disable storage
    },
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  browserConfig: {
    // Control how tracking calls are sent from the browser
    // 'sendBeacon' (default) uses navigator.sendBeacon with XHR fallback
    // 'xhr' forces XHR for all tracking requests including retry functionality
    networkTransportMode: 'sendBeacon',

    // Configure browser storage behavior
    clientStorage: {
      key: 'vwo_data', // defaults to vwo_fme_data
      provider: sessionStorage, // defaults to localStorage
      isDisabled: false, // defaults to false, set to true to disable storage
    },
  },
});
```

</details>

| **browserConfig Property** | **Description**                                                            | **Required** | **Type** | **Default**      |
| -------------------------- | -------------------------------------------------------------------------- | ------------ | -------- | ---------------- |
| `networkTransportMode`     | How tracking events are sent from the browser (`'sendBeacon'` or `'xhr'`). | No           | String   | `'sendBeacon'`   |
| `clientStorage.key`        | Key used to store data in browser storage.                                 | No           | String   | `'vwo_fme_data'` |
| `clientStorage.provider`   | Storage provider (e.g. `localStorage` or `sessionStorage`).                | No           | Object   | `localStorage`   |
| `clientStorage.isDisabled` | Disable browser storage completely.                                        | No           | Boolean  | `false`          |

Note: This feature is only applicable in browser environments. In Node.js environments, you should continue using the `storage` option for custom storage implementations.

### Logger

VWO by default logs all `ERROR` level messages to your server console.
To gain more control over VWO's logging behaviour, you can use the `logger` parameter in the `init` configuration.

| **Parameter** | **Description**                        | **Required** | **Type** | **Example**           |
| ------------- | -------------------------------------- | ------------ | -------- | --------------------- |
| `level`       | Log level to control verbosity of logs | Yes          | String   | `DEBUG`               |
| `prefix`      | Custom prefix for log messages         | No           | String   | `'CUSTOM LOG PREFIX'` |
| `transport`   | Custom logger implementation           | No           | Object   | See example below     |

#### Example 1: Set log level to control verbosity of logs

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient1 = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  logger: {
    level: 'DEBUG',
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient1 = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  logger: {
    level: 'DEBUG',
  },
});
```

</details>

#### Example 2: Add custom prefix to log messages for easier identification

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient2 = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  logger: {
    level: 'DEBUG',
    prefix: 'CUSTOM LOG PREFIX',
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient2 = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  logger: {
    level: 'DEBUG',
    prefix: 'CUSTOM LOG PREFIX',
  },
});
```

</details>

#### Example 3: Implement custom transport to handle logs your way

The `transport` parameter allows you to implement custom logging behavior by providing your own logging functions. You can define handlers for different log levels (`debug`, `info`, `warn`, `error`, `trace`) to process log messages according to your needs.

For example, you could:

- Send logs to a third-party logging service
- Write logs to a file
- Format log messages differently
- Filter or transform log messages
- Route different log levels to different destinations

The transport object should implement handlers for the log levels you want to customize. Each handler receives the log message as a parameter.

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient3 = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  logger: {
    transport: {
      level: 'INFO',
      log: (level, message) => {
        // your custom implementation here
      },
    },
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient3 = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  logger: {
    transport: {
      level: 'INFO',
      log: (level, message) => {
        // your custom implementation here
      },
    },
  },
});
```

</details>

For multiple transports you can use the `transports` parameter. For example:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient3 = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  logger: {
    transports: [
      {
        level: 'INFO',
        log: (level, message) => {
          // your custom implementation here
        },
      },
      {
        level: 'ERROR',
        log: (level, message) => {
          // your custom implementation here
        },
      },
    ],
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient3 = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  logger: {
    transports: [
      {
        level: 'INFO',
        log: (level, message) => {
          // your custom implementation here
        },
      },
      {
        level: 'ERROR',
        log: (level, message) => {
          // your custom implementation here
        },
      },
    ],
  },
});
```

</details>

### Integrations

VWO FME SDKs provide seamless integration with third-party tools like analytics platforms, monitoring services, customer data platforms (CDPs), and messaging systems. This is achieved through a simple yet powerful callback mechanism that receives VWO-specific properties and can forward them to any third-party tool of your choice.

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await vwo.init({
  sdkKey: '32-alpha-numeric-sdk-key', //replace with the SDK key for your environment
  accountId: '123456', //replace with your VWO account ID
  integrations: {
    callback(properties) {
      // your custom implementation here
    },
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await wingify.init({
  sdkKey: '32-alpha-numeric-sdk-key', //replace with the SDK key for your environment
  accountId: '123456', //replace with your Wingify account ID
  integrations: {
    callback(properties) {
      // your custom implementation here
    },
  },
});
```

</details>

### Wait for Tracking Calls

The `shouldWaitForTrackingCalls` is an optional parameter that allows you to control whether the SDK should wait for tracking calls to complete before resolving promises. When enabled, tracking API calls will wait for the server response before resolving.

This is particularly useful for edge computing environments like Cloudflare Workers, where it ensures that tracking calls complete before resolving the promise.

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  shouldWaitForTrackingCalls: true,
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  shouldWaitForTrackingCalls: true,
});
```

</details>

### Batch Events

The `batchEventData` configuration allows you to optimize network requests by batching multiple events together. This is particularly useful for high-traffic applications where you want to reduce the number of API calls.

| **Parameter**         | **Description**                                                         | **Required** | **Type** | **Default** |
| --------------------- | ----------------------------------------------------------------------- | ------------ | -------- | ----------- |
| `requestTimeInterval` | Time interval (in seconds) after which events are flushed to the server | No           | Number   | `600`       |
| `eventsPerRequest`    | Maximum number of events to batch together before sending to the server | No           | Number   | `100`       |
| `flushCallback`       | Callback function to be executed after events are flushed               | No           | Function | See example |

Example usage:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  batchEventData: {
    requestTimeInterval: 60, // Flush events every 60 seconds
    eventsPerRequest: 100, // Send up to 100 events per request
    flushCallback: (error, events) => {
      console.log('Events flushed successfully');
      // custom implementation here
    },
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  batchEventData: {
    requestTimeInterval: 60, // Flush events every 60 seconds
    eventsPerRequest: 100, // Send up to 100 events per request
    flushCallback: (error, events) => {
      console.log('Events flushed successfully');
      // custom implementation here
    },
  },
});
```

</details>

You can also manually flush events using the `flushEvents()` method:

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
vwoClient.flushEvents();
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
wingifyClient.flushEvents();
```

</details>

### Retry Config

The `retryConfig` parameter allows you to customize the retry behavior for network requests. This is particularly useful for applications that need to handle network failures gracefully with exponential backoff strategies.

| **Parameter**       | **Description**                                           | **Required** | **Type** | **Default** | **Validation**                      |
| ------------------- | --------------------------------------------------------- | ------------ | -------- | ----------- | ----------------------------------- |
| `shouldRetry`       | Whether to enable automatic retry on network failures     | No           | Boolean  | `true`      | Must be a boolean value             |
| `maxRetries`        | Maximum number of retry attempts before giving up         | No           | Number   | `3`         | Must be a non-negative integer >= 1 |
| `initialDelay`      | Initial delay (in seconds) before the first retry attempt | No           | Number   | `2`         | Must be a non-negative integer >= 1 |
| `backoffMultiplier` | Multiplier for exponential backoff between retry attempts | No           | Number   | `2`         | Must be a non-negative integer >= 2 |

#### How Retry Logic Works

The SDK implements an exponential backoff strategy for retrying failed network requests:

1. **Initial Request**: The SDK attempts the initial network request
2. **On Failure**: If the request fails and `shouldRetry` is `true`, the SDK waits for `initialDelay` seconds
3. **Exponential Backoff**: For subsequent retries, the delay is calculated as: `initialDelay × (backoffMultiplier ^ attempt)`
4. **Maximum Attempts**: The SDK will retry up to `maxRetries` times before giving up

#### Example Usage

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  retryConfig: {
    shouldRetry: true, // Enable retries
    maxRetries: 5, // Retry up to 5 times
    initialDelay: 3, // Wait 3 seconds before first retry
    backoffMultiplier: 2, // Double the delay for each subsequent retry
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  retryConfig: {
    shouldRetry: true, // Enable retries
    maxRetries: 5, // Retry up to 5 times
    initialDelay: 3, // Wait 3 seconds before first retry
    backoffMultiplier: 2, // Double the delay for each subsequent retry
  },
});
```

</details>

With this configuration, the retry delays would be:

- 1st retry: 3 seconds (3 × 2^0)
- 2nd retry: 6 seconds (3 × 2^1)
- 3rd retry: 12 seconds (3 × 2^2)
- 4th retry: 24 seconds (3 × 2^3)
- 5th retry: 48 seconds (3 × 2^4)

### HTTPS Agent Config

The `httpsAgentConfig` option lets you customize the underlying Node.js HTTPS agent used by the SDK for network calls. This is useful when you need finer control over TCP connection reuse, socket pool sizing, and timeouts.

| **Parameter**    | **Description**                                                         | **Required** | **Type** | **Default** | **Minimum** |
| ---------------- | ----------------------------------------------------------------------- | ------------ | -------- | ----------- | ----------- |
| `keepAlive`      | Reuse TCP connections so that multiple requests can use the same socket | No           | Boolean  | `true`      | —           |
| `maxSockets`     | Maximum number of sockets allowed per host                              | No           | Number   | `100`       | `50`        |
| `maxFreeSockets` | Maximum number of sockets to leave open in a free state                 | No           | Number   | `20`        | `10`        |
| `timeout`        | Socket timeout in milliseconds                                          | No           | Number   | `60000`     | `30000`     |

If any field is missing or below the minimum, the SDK uses the default value for that field.

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  httpsAgentConfig: {
    keepAlive: true,
    maxSockets: 100,
    maxFreeSockets: 20,
    timeout: 60000, // in milliseconds -- this is socket timeout
  },
});
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  httpsAgentConfig: {
    keepAlive: true,
    maxSockets: 100,
    maxFreeSockets: 20,
    timeout: 60000, // in milliseconds -- this is socket timeout
  },
});
```

</details>

### Edge Config

The `edgeConfig` option enables edge/serverless environment optimizations. This configuration should only be passed in serverless environments (e.g., Cloudflare Workers). When used in Cloudflare environments, events are automatically flushed using `ctx.waitUntil(vwoClient.flushEvents());` to ensure proper event tracking after execution completes.

| **Parameter**                | **Description**                                           | **Required** | **Type** | **Default** |
| ---------------------------- | --------------------------------------------------------- | ------------ | -------- | ----------- |
| `shouldWaitForTrackingCalls` | Ensures tracking calls complete before resolving promises | Yes          | Boolean  | `false`     |

#### Example Usage

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const vwoClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  edgeConfig: {
    shouldWaitForTrackingCalls: true,
  },
});

// at the end flush all events
await vwoClient.flushEvents();
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const wingifyClient = await init({
  accountId: '123456',
  sdkKey: '32-alpha-numeric-sdk-key',
  edgeConfig: {
    shouldWaitForTrackingCalls: true,
  },
});

// at the end flush all events
await wingifyClient.flushEvents();
```

</details>

**Note:** In Cloudflare, use `ctx.waitUntil(vwoClient.flushEvents());` to ensure all events flush.

### Get UUID for a user and VWO account

The `getUUID` method allows you to generate a UUID that gets stored on VWO by providing a `userId` and `accountId`. This UUID is generated using a deterministic algorithm based on the user and account identifiers, ensuring consistent UUID generation for the same user-account combination.

#### Parameters

| **Parameter** | **Description**                    | **Required** | **Type** | **Example**  |
| ------------- | ---------------------------------- | ------------ | -------- | ------------ |
| `userId`      | The unique identifier for the user | Yes          | String   | `'user-123'` |
| `accountId`   | The account ID                     | Yes          | String   | `'123456'`   |

#### Return Value

Returns a UUID string formatted without dashes and in uppercase (e.g., `'CC25A368ADA0542699EAD62489811105'`).

#### Example Usage

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const { getUUID } = require('vwo-fme-node-sdk');

// Generate UUID for a user
const userId = 'user-123';
const accountId = '123456';
const uuid = getUUID(userId, accountId);

console.log('Generated UUID:', uuid);
// Output: Generated UUID: CC25A368ADA0542699EAD62489811105
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const { getUUID } = require('wingify-fme-node-sdk');

// Generate UUID for a user
const userId = 'user-123';
const accountId = '123456';
const uuid = getUUID(userId, accountId);

console.log('Generated UUID:', uuid);
// Output: Generated UUID: CC25A368ADA0542699EAD62489811105
```

</details>

### Multiple SDK Instances

The SDK supports creating multiple instances, each with its own isolated configuration, services, and state. This is particularly useful when you need to work with multiple VWO accounts or environments simultaneously.

If SDK version less than 1.50.0, use the VWO snippet. If SDK version 1.50.0 or later, we recommend switching to the Wingify snippet

<details>
<summary>VWO (SDK version &lt; 1.50.0)</summary>

```javascript
const { init } = require('vwo-fme-node-sdk');

// Initialize multiple VWO clients with different account IDs and SDK keys
(async function () {
  // First instance for production environment
  const vwoClientProd = await init({
    accountId: '123456',
    sdkKey: '32-alpha-numeric-sdk-key-prod',
  });

  // Second instance for staging environment
  const vwoClientStaging = await init({
    accountId: '789012',
    sdkKey: '32-alpha-numeric-sdk-key-staging',
  });

  // Each instance operates independently with its own settings and state
  const userContext = { id: 'unique_user_id' };

  // Use production client
  const prodFeature = await vwoClientProd.getFlag('feature_key', userContext);
  console.log('Production feature enabled:', prodFeature.isEnabled());

  // Use staging client
  const stagingFeature = await vwoClientStaging.getFlag('feature_key', userContext);
  console.log('Staging feature enabled:', stagingFeature.isEnabled());
})();
```

</details>

<details>
<summary>Wingify (SDK version &gt;= 1.50.0) — recommended</summary>

```javascript
const { init } = require('wingify-fme-node-sdk');

// Initialize multiple Wingify clients with different account IDs and SDK keys
(async function () {
  // First instance for production environment
  const wingifyClientProd = await init({
    accountId: '123456',
    sdkKey: '32-alpha-numeric-sdk-key-prod',
  });

  // Second instance for staging environment
  const wingifyClientStaging = await init({
    accountId: '789012',
    sdkKey: '32-alpha-numeric-sdk-key-staging',
  });

  // Each instance operates independently with its own settings and state
  const userContext = { id: 'unique_user_id' };

  // Use production client
  const prodFeature = await wingifyClientProd.getFlag('feature_key', userContext);
  console.log('Production feature enabled:', prodFeature.isEnabled());

  // Use staging client
  const stagingFeature = await wingifyClientStaging.getFlag('feature_key', userContext);
  console.log('Staging feature enabled:', stagingFeature.isEnabled());
})();
```

</details>

Each SDK instance maintains its own:

- Settings and configuration
- Services (storage, logger, network layer, etc.)
- Utils and helper functions
- State and cached data

This ensures complete isolation between instances, allowing you to safely use multiple VWO accounts or environments in the same application without any interference.

### Version History

The version history tracks changes, improvements, and bug fixes in each version. For a full history, see the [CHANGELOG.md](https://github.com/wingify/vwo-fme-node-sdk/blob/master/CHANGELOG.md).

## Development and Testing

### Install Dependencies and Bootstrap Git Hooks

```bash
yarn install
```

### Compile TypeScript to JavaScript

```bash
yarn build
```

### Run Tests

```bash
# production tests
yarn run test:prod

# development tests
yarn run test:dev
```

## Contributing

We welcome contributions to improve this SDK! Please read our [contributing guidelines](https://github.com/wingify/vwo-fme-node-sdk/blob/master/CONTRIBUTING.md) before submitting a PR.

## Code of Conduct

Our [Code of Conduct](https://github.com/wingify/vwo-fme-node-sdk/blob/master/CODE_OF_CONDUCT.md) outlines expectations for all contributors and maintainers.

## License

[Apache License, Version 2.0](https://github.com/wingify/vwo-fme-node-sdk/blob/master/LICENSE)

Copyright 2024-2026 Wingify Software Pvt. Ltd.
