import type { Person } from "../lib/types";

/**
 * -----------------------------------------------------------------------------
 *  YOUR WISHLIST DATA
 * -----------------------------------------------------------------------------
 *
 *  This is the only file you edit to change gifts and people.
 *  Don't worry — you don't have to understand code. Claude Code can do it
 *  for you. Just open Claude Code in this project and say what you want.
 *
 *
 *  TO SET UP YOUR WISHLIST THE FIRST TIME:
 *    Open Claude Code and type:
 *
 *       "Let's set up my wishlist."
 *
 *    It will ask you what to name your wishlist, who's on it, and then do
 *    the work of updating this file for you.
 *
 *
 *  TO ADD A GIFT:
 *    Open Claude Code and type:
 *
 *       "Let's add a gift."
 *
 *    It'll ask who the gift is for, grab the product link and a screenshot
 *    from you, save the photo, and add the gift to the right person below.
 *    Push the changes and the new gift is live in about 90 seconds.
 *
 *
 *  TO ADD OR RENAME A PERSON, OR CHANGE THE WISHLIST TITLE:
 *    Just ask Claude Code in plain English. You don't need to touch this
 *    file yourself — but if you want to, the shape of each gift is:
 *      id:      a unique string. Anything works ("sofia-ski-jacket").
 *      name:    what to call the gift.
 *      link:    the product URL shoppers click to buy.
 *      image:   path to the photo under /public (e.g. "/gifts/photo.jpg").
 *      price:   optional ("$99").
 *      details: optional ("Size M, blue").
 * -----------------------------------------------------------------------------
 */

export const WISHLIST_TITLE = "The Rivera Family Wishlist";

export const people: Person[] = [
  {
    slug: "sofia",
    name: "Sofia",
    gifts: [],
  },
  {
    slug: "marco",
    name: "Marco",
    gifts: [],
  },
  {
    slug: "luna",
    name: "Luna",
    gifts: [],
  },
];
