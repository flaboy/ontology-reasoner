#!/usr/bin/env node
import {main} from './CommandLine.mjs';

process.exitCode = await main(process.argv.slice(2));
