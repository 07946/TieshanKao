declare namespace APJS {
  /**
   * @class AudioComponent
   * @extends DynamicComponent
   * @description Audio component. Component that plays back audio.
   */
  class AudioComponent extends DynamicComponent {
    protected constructor();
  
    /**
     * @readonly
     * @description Get audio duration.
     * @type: number
     */
    get duration(): number;
  
    get loopCount(): number;
  
    set loopCount(value: number);
  
    get volume(): number;
  
    set volume(value: number);
  
    /**
     * @description Pause audio playback.
     */
    pause(): void;
  
    /**
     * @description Start audio playback.
     */
    play(): void;
  
    /**
     * @description Resume audio playback.
     */
    resume(): void;
  
    /**
     * @description Stop audio playback.
     */
    stop(): void;
  }
}