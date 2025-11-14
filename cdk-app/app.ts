#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { SpApiStack20251114100656 } from './stack';

const app = new cdk.App();
new SpApiStack20251114100656(app, 'SpApiStack20251114100656', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});

app.synth();
