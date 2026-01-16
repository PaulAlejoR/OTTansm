/**
 * Stream Service Exports
 */
export * from './stream.api';
export * from './stream.types';

// Named exports for convenience
import * as streamApiModule from './stream.api';
export const streamApi = streamApiModule;

// StreamService class wrapper for OOP usage
export class StreamService {
  static getStreams = streamApiModule.getStreams;
  static getStreamById = streamApiModule.getStreamById;
  static createStream = streamApiModule.createStream;
  static updateStream = streamApiModule.updateStream;
  static deleteStream = streamApiModule.deleteStream;
  static startStream = streamApiModule.startStream;
  static endStream = streamApiModule.endStream;
  static getStreamKey = streamApiModule.getStreamKey;
  static generateStreamKey = streamApiModule.generateStreamKey;
  static getStreamStats = streamApiModule.getStreamStats;
  static getStreamAnalytics = streamApiModule.getStreamAnalytics;
  static getStreamHealth = streamApiModule.getStreamHealth;
  static getPlatformStats = streamApiModule.getPlatformStreamStats;
}