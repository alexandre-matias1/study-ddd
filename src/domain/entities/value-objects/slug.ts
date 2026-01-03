export class Slug {
  public value: string;
  
  constructor(value: string){
    this.value = value
  }

  /**
   * Receives a string and normalize it as a slug.
   * 
   * Example: "An example title" => "an-example-title"
   * 
   * @param text {string}
   */


  static createFromFext(text: string){
    const slugText = text
    .normalize("NFKD")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '')
    .replace(/[^\w]+/g, '')
  }
}