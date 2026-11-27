import test from "node:test";
import assert from "node:assert/strict";
import {getFashionFilterOptions,matchesFashionVariantFilters,getFashionVariantPrice} from "../lib/fashion-filters.ts";

const products=[
  {variants:[
    {options:{Size:"S",Color:"Black"},price:100,stock:3},
    {options:{Size:"M",Color:"Black"},price:90,stock:0},
    {options:{Size:"M",Colour:"White"},price:120,salePrice:110,stock:5}
  ]},
  {variants:[{options:{size:"XL",colour:"Navy"},price:200,stock:2}]}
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

test("uses the selected variant price when size and colour filters are active",()=>{
  assert.equal(getFashionVariantPrice(products[0],{size:"M",colour:"White"}),110);
  assert.equal(getFashionVariantPrice(products[0],{size:"S",colour:"Black"}),100);
  assert.equal(getFashionVariantPrice(products[0],{size:"M",colour:"Black"}),null);
});
