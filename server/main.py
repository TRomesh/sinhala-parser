# coding: utf-8
import os
import time
import logging
import json
from contextlib import asynccontextmanager

import nltk
from dicttoxml import dicttoxml
from fastapi import FastAPI, Request, Response
from nltk.chunk.regexp import RegexpParser
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn import svm

# Global variables to hold the trained model and vectorizer
vectorizer = None
classifier_rbf = None

# Logger setup
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger('sinhala-parser')
if not os.path.exists(os.path.abspath('server/logs')):
    os.makedirs(os.path.abspath('server/logs'))
logger_handler = logging.FileHandler('server/logs/sinhala-parser.log')
logger_format = '%(asctime)-s - %(levelname)s : %(message)s'
logger_handler.setFormatter(logging.Formatter(logger_format))
logger.addHandler(logger_handler)

def train_model():
    """Trains the SVM model and initializes the vectorizer."""
    global vectorizer, classifier_rbf
    logger.debug('Training model...')
    train_data = []
    train_labels = []

    with open(os.path.join(os.path.dirname(__file__), "data/train.txt")) as f:
        data = f.read().split()

    for i in range(len(data)):
        if (i % 2) == 0:
            train_data.append(data[i])
        else:
            train_labels.append(data[i])

    vectorizer = TfidfVectorizer(min_df=1,
                                 max_df=0.9,
                                 sublinear_tf=True,
                                 stop_words=[],
                                 strip_accents='unicode',
                                 analyzer='word',
                                 use_idf=False,
                                 decode_error='ignore')

    train_vectors = vectorizer.fit_transform(train_data)
    classifier_rbf = svm.LinearSVC()
    classifier_rbf.fit(train_vectors, train_labels)
    logger.debug('Model training complete.')

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Load the ML model
    train_model()
    yield
    # Clean up the ML model and release the resources
    logger.debug("Cleaning up resources.")


app = FastAPI(lifespan=lifespan)

class Tree:
    def __init__(self):
        self.sentence = []
        logger.debug('Initialized tree object.')

    def depict_tree(self, words, label):
        logger.debug('Invoked depict_tree method.')
        result = None
        for index in range(len(words)):
            self.sentence.append((words[index], label[index]))
            parser = RegexpParser('''
                        NP: {<NMP>?<NMV>*<NMP>}
                        VP: {<KPD> <NP|KRW>*}
                    ''')
            result = parser.parse(self.sentence)
        logger.debug("Successfully depicted the tree for given words.")
        return result

    def get_json_result(self, tree):
        logger.debug('Invoked get_json_result method.')
        json_value = self.__traverse_tree(tree)
        logger.debug("Successfully retrieved JSON result for the given tree object.")
        return "{\"SENTENCE\":[" + json_value + "]}"

    def get_xml_result(self, tree):
        logger.debug('Invoked get_xml_result method.')
        json_value = json.loads(self.get_json_result(tree))
        xml_value = dicttoxml(json_value)
        logger.debug("Successfully retrieved XML result for the given tree object.")
        return xml_value

    def __traverse_tree(self, tree):
        logger.debug('Invoked __traverse_tree method.')
        json_value = ""
        index = 1
        for subtree in tree:
            logger.debug('Traversing tree loop number: %d', index)
            index += 1
            if type(subtree) == nltk.tree.Tree:
                if subtree.height() > 2:
                    if index == len(tree) + 1:
                        outer_json = "{\"" + subtree.label() + "\": [" + self.__traverse_tree(subtree) + "]}"
                    else:
                        outer_json = "{\"" + subtree.label() + "\": [" + self.__traverse_tree(subtree) + "]},"
                else:
                    inner_json_value = json.loads(json.dumps(subtree, ensure_ascii=False))
                    inner_json = self.__create_inner_json_subtree(inner_json_value)
                    outer_json = self.__create_outer_json(tree, subtree, index, inner_json)
            else:
                inner_json_value = json.loads(json.dumps(subtree, ensure_ascii=False))
                outer_json = self.__create_inner_json(tree, index, inner_json_value)
            json_value += outer_json
            logger.debug('Successfully traversed tree loop number: %d', index-1)
        logger.debug("Successfully traversed tree.")
        return json_value

    def __create_inner_json_subtree(self, inner_json_value):
        logger.debug('Invoked __create_inner_json_subtree method.')
        inner_json = "["
        for index in range(len(inner_json_value)):
            if index == len(inner_json_value) - 1:
                inner_json += "{\"" + inner_json_value[index][1] + "\":\"" + inner_json_value[index][0] + "\"}"
            else:
                inner_json += "{\"" + inner_json_value[index][1] + "\":\"" + inner_json_value[index][0] + "\"},"
        inner_json += "]"
        logger.debug("Successfully created inner JSON subtree.")
        return inner_json

    def __create_inner_json(self, tree, index, inner_json_value):
        logger.debug('Invoked __create_inner_json method.')
        if index == len(tree) + 1:
            inner_json = "{\"" + inner_json_value[1] + "\":\"" + inner_json_value[0] + "\"}"
        else:
            inner_json = "{\"" + inner_json_value[1] + "\":\"" + inner_json_value[0] + "\"},"
        logger.debug("Successfully created inner JSON.")
        return inner_json

    def __create_outer_json(self, tree, subtree, index, inner_json):
        logger.debug('Invoked __create_outer_json method.')
        if index == len(tree) + 1:
            outer_json = "{\"" + subtree.label() + "\":" + inner_json + "}"
        else:
            outer_json = "{\"" + subtree.label() + "\":" + inner_json + "},"
        logger.debug("Successfully created outer JSON.")
        return outer_json


def tag(user_input):
    """Tags the user input using the trained model."""
    logger.debug('Tagging input: %s', user_input)
    test_vectors = vectorizer.transform(user_input)
    prediction_rbf = classifier_rbf.predict(test_vectors)
    logger.debug('Prediction: %s', prediction_rbf)
    return prediction_rbf

def tree_builder(data):
    words = data.split()
    labels = tag(words)
    tree = Tree()
    return tree, tree.depict_tree(words, labels)

def tree_builder_json(data):
    tree, result = tree_builder(data)
    result_json = tree.get_json_result(result)
    return result_json

def tree_builder_xml(data):
    tree, result = tree_builder(data)
    result_xml = tree.get_xml_result(result)
    return result_xml

@app.get("/api")
async def read_item(request: Request, data: str):
    if not data:
        return {"error": "No data provided"}

    accept_header = request.headers.get('accept')
    if accept_header == 'application/xml':
        result = tree_builder_xml(data)
        return Response(content=result, media_type="application/xml")
    else:
        result = tree_builder_json(data)
        return Response(content=result, media_type="application/json")

from fastapi.staticfiles import StaticFiles
app.mount("/", StaticFiles(directory="server/static", html=True), name="static")
