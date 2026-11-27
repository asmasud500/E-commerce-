import test from "node:test";
import assert from "node:assert/strict";
import {getFashionFilterOptions,matchesFashionVariantFilters} from "../lib/fashion-filters.ts";

const products=[
  {variants:[
    {options:{Size:"S",Color:"Black"},stock:3},
    {options:{Size:"M",Color:"Black"},stock:0},
    {options:{Size:"M",Colour:"White"},stock:5}
  ]},
  {variants:[{options:{size:"XL",colour:"Navy"},stock:2}]}
];

test("collects unique in-stock size and colour values",()=>{
  assert.deepEqual(getFashionFilterOptions(products),{
    sizes:["M","S","XL"],
    colours:["Black","Navy","White"]
  });
});

test("matches size and colour on the same available variant",()=>{
  assert.equal(matchesFashionVariantFilters(products[0],{size:"S",colour:"black"}),true);
  assert.equal(matchesFashionVariantFilters(products[0],{size:"M",colour:"Black"}),false);
  assert.equal(matchesFashionVariantFilters(products[0],{size:"M",colour:"White"}),true);
});

test("does not exclude legacy products when no variant filters are selected",()=>{
  assert.equal(matchesFashionVariantFilters({stock:5},{ }),true);
});

test("does not match a selected size when product has no matching variant",()=>{
  assert.equal(matchesFashionVariantFilters({variants:[{options:{Fit:"Regular"},stock:5}]},{size:"M"}),false);
});
